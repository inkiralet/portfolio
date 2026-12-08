// The Eter Beacon's screen (LumenRP textures/blocks/ui): a tool slot, five book slots in a cross, an arrow and the
// output, over the player's inventory. Books can be dragged between slots, just to play with; nothing is crafted.
(function () {
  const PIXEL = 'var(--beacon-px)';  // one texture pixel on screen
  const BOOKS = ['haste', 'fortune', 'efficiency', 'silk_touch', 'vein_mine', 'attractor', 'heat', 'regeneration', 'absorption', 'fire_resistance'];
  const CROSS = [[79, 20], [61, 38], [79, 38], [97, 38], [79, 56]];  // top, left, middle, right, bottom (texture pixels)
  const STARTING = {0: 'efficiency', 1: 'fortune', 2: 'haste'};  // as the owner's screenshot shows
  
  let root = null;
  let painted = true;

  function asset(name) {
    return 'art/beacon/ui/' + (painted ? 'painted/' : '') + name;
  }

  function place(element, x, y, width, height) {
    element.style.left = `calc(${x} * ${PIXEL})`;
    element.style.top = `calc(${y} * ${PIXEL})`;
    if (width) element.style.width = `calc(${width} * ${PIXEL})`;
    if (height) element.style.height = `calc(${height} * ${PIXEL})`;
  }

  function picture(name, x, y, width, height, className) {
    const image = document.createElement('img');
    image.className = className || 'beacon-picture';
    image.dataset.asset = name;
    image.draggable = false;
    image.src = asset(name);
    place(image, x, y, width, height);
    return image;
  }

  function slot(panel, x, y, background, crop) {
    const cell = document.createElement('div');
    cell.className = 'beacon-slot';
    place(cell, x, y, 18, 18);
    cell.dataset.asset = background;
    cell.dataset.crop = crop || 0;
    panel.append(cell);
    return cell;
  }

  function putBook(cell, name) {
    cell.querySelector('.beacon-book')?.remove();
    if (!name) return;
    const book = picture('books/' + name + '.png', 1, 1, 16, 16, 'beacon-book');
    book.dataset.book = name;
    cell.append(book);
  }

  function paintAll() {
    root.querySelectorAll('[data-asset]').forEach(element => {
      if (element.tagName === 'IMG') {
        element.src = asset(element.dataset.asset);
        return;
      }
      element.style.backgroundImage = `url(${asset(element.dataset.asset)})`;
      element.style.backgroundPosition = `calc(${-element.dataset.crop} * ${PIXEL}) 0`;
      element.style.backgroundSize = element.dataset.asset.startsWith('output') ? `calc(36 * ${PIXEL}) 100%` : '100% 100%';
    });
    root.classList.toggle('beacon-painted', painted);
    root.querySelector('.beacon-panel').style.borderImageSource = `url(${asset('frame.png')})`;
  }

  function updateArrow() {
    // the arrow stays empty: it only fills while crafting, and the tool slot here holds no pickaxe
    const arrow = root.querySelector('.beacon-arrow');
    arrow.dataset.asset = 'arrow/slot_arrow_0.png';
    arrow.src = asset(arrow.dataset.asset);
  }

  // As the game's inventory: press a book to lift it onto the cursor, press a slot to put it down (swapping with
  // what is there). Dragging works too: let go over another slot and it lands there.
  function enableMoving() {
    let held = null;
    let pressedSlot = null;

    const slotAt = event => document.elementsFromPoint(event.clientX, event.clientY)
      .find(e => e.classList && e.classList.contains('beacon-slot') && e.dataset.holds === 'books');

    const follow = event => {
      if (!held) return;
      const bounds = root.getBoundingClientRect();
      const scale = bounds.width / root.offsetWidth;  // the screen is scaled by its transform-free size
      held.ghost.style.left = (event.clientX - bounds.left) / scale + 'px';
      held.ghost.style.top = (event.clientY - bounds.top) / scale + 'px';
    };

    const lift = (cell, event) => {
      const book = cell.querySelector('.beacon-book');
      const ghost = book.cloneNode();
      ghost.className = 'beacon-held';
      root.append(ghost);  // inside the screen, so it draws above it in the dialog's layer
      held = {name: book.dataset.book, ghost};
      putBook(cell, null);
      follow(event);
    };

    root.addEventListener('pointerdown', event => {
      const cell = slotAt(event);
      if (!cell) return;
      event.preventDefault();
      pressedSlot = cell;
      if (held) {
        const there = cell.querySelector('.beacon-book');
        const name = held.name;
        held.ghost.remove();
        held = null;
        const swapped = there && there.dataset.book;
        putBook(cell, name);
        if (swapped) {
          held = {name: swapped, ghost: cell.querySelector('.beacon-book').cloneNode()};
          held.ghost.src = asset('books/' + swapped + '.png');
          held.ghost.className = 'beacon-held';
          root.append(held.ghost);
          follow(event);
        }
        pressedSlot = null;
        return;
      }
      if (cell.querySelector('.beacon-book')) lift(cell, event);
    });
    addEventListener('pointermove', follow);
    addEventListener('pointerup', event => {
      if (!held || !pressedSlot) return;
      const cell = slotAt(event);
      if (cell && cell !== pressedSlot) {  // a drag: land where it was let go
        const there = cell.querySelector('.beacon-book');
        const name = held.name;
        held.ghost.remove();
        held = null;
        putBook(cell, name);
        if (there) putBook(pressedSlot, there.dataset.book);
      }
      pressedSlot = null;
    });
  }

  function build(container) {
    root = document.createElement('div');
    root.className = 'beacon-ui';
    const panel = document.createElement('div');
    panel.className = 'beacon-panel';
    root.append(panel);
    root.append(picture('title_bar.png', 7, -5, 72, 21, 'beacon-picture beacon-title'));  // overlaps the panel's top edge, as in the game

    const close = picture('close.png', 161, 9, 5, 5, 'beacon-picture beacon-close');
    close.onclick = () => window.BEACON_UI.hide();
    panel.append(close);

    slot(panel, 25, 20, 'output.png', 0);  // the tool goes here (its slot shows a ghost pickaxe)
    CROSS.forEach(([x, y], i) => {
      const cell = slot(panel, x, y, 'empty.png');
      cell.classList.add('beacon-cross');
      cell.dataset.holds = 'books';
      putBook(cell, STARTING[i]);
    });
    const arrow = picture('arrow/slot_arrow_0.png', 115, 38, 18, 18, 'beacon-picture beacon-arrow');
    panel.append(arrow);
    slot(panel, 133, 38, 'output.png', 0);  // the result slot shows the same ghost pickaxe

    panel.append(picture('inventory_label.png', 7, 76, 49, 8));  // cut from the owner's screenshot of the game
    const spare = BOOKS.filter(name => !Object.values(STARTING).includes(name));
    for (let row = 0; row < 4; row++) {
      for (let column = 0; column < 9; column++) {
        const y = row < 3 ? 86 + row * 18 : 144;  // three rows, then the hotbar a little apart
        const cell = slot(panel, 7 + column * 18, y, 'empty.png');
        cell.dataset.holds = 'books';
        if (row === 0) putBook(cell, spare[column]);
      }
    }
    container.append(root);
    enableMoving();
    paintAll();
    updateArrow();
  }

  window.BEACON_UI = {
    show(container, original) {
      painted = !original;
      if (!root) build(container);
      const viewer = container.getBoundingClientRect();  // sized to the 3D viewer, not the window: on a big screen it covered the viewer's own controls
      const fit = Math.min(viewer.width * 0.8 / 176, viewer.height * 0.8 / 172);
      root.style.setProperty('--beacon-px', (fit < 2 ? fit : Math.floor(fit / 2) * 2) + 'px'  // whole even pixels when there is room; on a phone it shrinks to fit);
      paintAll();
      root.style.display = 'block';
    },
    hide() {
      if (root) root.style.display = 'none';
    },
    setOriginal(original) {
      painted = !original;
      if (root) paintAll();
    },
  };
})();
