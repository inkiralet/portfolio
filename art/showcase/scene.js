// Sprite showcase: the inventory with every sprite opens with the view, over an empty world.
(window.SCENES = window.SCENES || {})['art/showcase/scene'] = {
  build() {
    let shown = false;
    return {
      setOriginal: original => {
        if (shown) return window.SPRITES_UI.setOriginal(original);
        shown = true;
        window.SPRITES_UI.show(original);
      },
    };
  },
};
