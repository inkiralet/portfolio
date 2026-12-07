// Beacon scene: flowers around the block, glowing glyphs rising from it, sparkles twinkling.
// shortcut: the glyphs are drawn here (the game's glyph sheet is not in the project); swap in the sheet if it arrives.
(window.SCENES = window.SCENES || {})['art/beacon/scene'] = {
  flowers: [{"painted": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAA3klEQVR4nGNgGAWjgIGBEVsgmGv4/v/47RKcz8+lx3DyxmasahmRORpy8v9BikGak72q4eJzt7XC2TcePUTRw4SseWLNRoamoma4ZHyVNcObZy/AbJAcCIPUYbhAQ07+v79BMoOIlASDnpEZw6Vzp+AaQQAkDjJsYdtRsPjGC3PhLmFC9xNIMwwUTwmGs0GasQEUA0Cmw/wLsrU3Zy2YhokjuwrFAJBzQM4CKQYF4poDm8GKYZoP3DrNAPMizPnlfk3gsAAbAOKABEEaQxx8wSaDNME0w1wEkodphokDADUHddTv0fiYAAAAAElFTkSuQmCC", "original": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABL0lEQVR4nGNgGAWjgIGBEVsgCKd1///04AaYzS4kxsDOJ8TwdlYpVrWMyByeiMr/IMUgzb75dWCxN19+MByf2wU2CAS+rGhH0cMCY7C6Jf+fkBMLZhdMeQfWWOurxpA3+wBYM1yOgeE/siGMMJvlbTwZwpV4GE4aGDLI7T/AcOANwhYHEQaGoEAHhuMHzjOsvPeF4eGR7XCXMIGIn+9ewRWDNINp9t8Mk1IdwDQIrFsPEUdXDzYABD58/AQ2fc4xP4ZvSgUM/Dw8DD2LdoPpN2x5YHGQPEgd1kAEeSM4fxvDq+1vGM79e8lgp6/JwCXDxPDtyT+GQxevw/nL6k0Yfu+ay5gwyeT/grwzjGAXgDggP+0/c5NBzFOEwYhJHKwJphnEB2kGycM0v3zzHGwxAJjahcOWQQAXAAAAAElFTkSuQmCC"}, {"painted": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAA60lEQVR4nGNgGAXDADBiE9SQk/8PY9949JCRaAM0oBqTvarhYnO3tYINwWUoC7Jmfi49uMb4KmuG3py1cDk0Q//DDGGEKZhYsxEseencKYY3z15gOFVESgJu6MYLc+GuYAJp9jdIBmvEpunArdNgNshQmItgoDtj1n8mZAFkQ4qnBIPppqJmBicfPzAbZDMIg7xjruH7v3RGGiPcAJANoACD2QyzzdCDFW4wyKUgsObAZoYQB19ELMACCSQBAg5qpmBD0AHIAlBAg+Q7N9VBwqDcrwkcosimgvwNchFIDGYoiAapA2mGhQtIHACfSHiYROsmMwAAAABJRU5ErkJggg==", "original": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABf0lEQVR4nGNgGAXDADBiE2R1S/4PotmFxBi+rGjHqgYGWJA5PBGVYI1usRlg/psvPxjOMTD8BxkCMxQEfu+ay4hhAE9E5X9+ZV24xlpfNYa82QcYfr57BXaRb34dXO44A8N/mCEsMCdPyIkFK3j26QfD8tvPGPJmPwPzDeycGYRERFAMBXntN8wFPBGV/+VtPMEaTxoYMsjtP8Agxw6RlpUQZzh66i4Dw5s3DF9+ssINhYH44/r/WUBOhAGQZhgoiXNlOH7gPIOFlxWYX3/wHsOrg+vBtgfnb2PYb83xf6HlRUYmkOSHj58YVt77wjDnmB/DN6UCBn4eHoaeRbsZnr//yCBvpAl2nQA/H4OYfSA4TPafucngaKKOiEaQN0Cmvtr+huHcv5cMdvqaDFwyTAxc9yaAFUkK8jPcFUxkWFZvwiDpu5TB6b8Ow4K8M2C9TAmTTMDRBDJVzFOEwYhJnOHQxesM3578Y1h33ZXhwc0YsGaQPCjkQZpfvnkO9yoASoiieE9wR0IAAAAASUVORK5CYII="}, {"painted": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAA3klEQVR4nGNgGAWjgATQnTHrP14FGnLy/2GYFM0sMM0TazaCBS6dO8Uwd1srXEOyVzXDm2cvwGpgYjcePWSEsRlBEv4GyQwiUhIMekZmYANAGkAAJAZiH7h1miHEwRdu69xtrWBDQC5jQnYOSDMMFE8JBtNOPn4MTUXNYHZ8lTXccHMN3/+lM9IY4QaAJEAmw2zuzVkLZht6sMJdBRMDAZiLwH4BeQPk1zUHNoMFHdRMwYagA5AF/Fx6YPnOTXVgvUzlfk3/Qf4BaYaZCvIzyEaQGMxQEA1SB9IMkocBAIecbccDqIi5AAAAAElFTkSuQmCC", "original": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABS0lEQVR4nGNgGAWjgAQQf1z/PzZxRhiDJ6ISruDLinZGdM0LLS+iiMEAC4hgdUv+PyEnFizw7NMPhi4GBrBhP9+9YohqPMPw7ck/sBqYpt+75sINYwHZLG/jCdZ40sCQQW7/AQZrB0ewpKyEOMPHJzEMJ1/cZvDN3wIWe/PlB8NxBob/IENALmMC2QIDIM0wUBLnyiDH9pfBXXIlQ53hObDGTEc5htcvnjGwC4kxyE3mAHuLCaT4w8dPDCvvfWGYc8yP4ZtSAQM/Dw9Dz6LdDM/ff2SQN9IEuw6kMW82wgJHE3VEIIK8EZy/jeHV9jcM5/69ZLDT12TgkmFi4Lo3AaxIUpCf4a5gIsOyehMGSd+lDE7/dRgW5J0B62VKmGTyHxTq+8/cZBDzFGEwYhJnOHTxOjjg1l13ZXhwMwasGSQP8jdI88s3z+EuAQCqaYs9cemsfgAAAABJRU5ErkJggg=="}, {"painted": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABQElEQVR4nGNgGPKAEZughpz8fxj7xqOHjEQboAHVmOxVDRebu60VbAguQ1mQNfNz6cE1xldZM/TmrIXLoRn6H2YII0zBxJqNYMlL504xvHn2AsOpIlIScEM3XpgLdwULSLO/QTJYo56RGYYmkBfA4AIDw5tnySjy3Rmz/sO9AAL5Lf5w9qEj2xjsbLwwwgMWRmsObP5fOiONkQVZElkxSDMIgLxTPCWYYWHbUQZYGMHUnryxGREGyDaDFOMKB5g3Qa4FhQMLegiDbAaFCQgcuHWaIcTBF8MwUHhB1Mz9zwRzJiiEQQCm2cnHj6GpqBnMBnkBWTMyABsAAqDoARkEshWm0NCDFS4Hcj7M/8guAoeBuYbvf5BT1xzYDLYV3RaYK2GGg9TCUijcAJgEyBB0toOaKYpmkPjJG5sZy/2a/gMAkGuxJb5NOmwAAAAASUVORK5CYII=", "original": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAACEElEQVR4nGNgGPKAEZsgq1vyfxDNLiTG8GVFO1Y1MMCCzOGJqARrdIvNAPPffPnBcI6B4T/IEJihIPB711xGDAN4Iir/8yvrwjXW+qox5M0+wPDz3Suwi3zz6+ByxxkY/sMMYYE5eUJOLFjBs08/GJbffsaQN/sZmG9g58wgJCKCYijIa79hLuCJqPwvb+MJ1njSwJBBbv8BBjl2iLSshDjDihW7wK4AgbwXMSj+jz+u/58FJgkCuxJS4OxtG+YwBCZVMRgFJjCI8HBA5BfPANPB+dsY9ltz/F9oeZER7IUPHz8xNE9YyGCZXAZX7BUAMez1i2cMtakODM2bbzHAwmjtRJAhDAwLGS5CohE5hEE2gxRzvn/I8O7NG4YvvJJwV0Wq8jNI8UEsyGzqBccGC0gzus0q3jEMPJ/fMHz59o3BWkeI4fGLl2C55+8/gsPJ/MJ5BjW/eIaHQmL/mUAhCnJmpqMcOKSdgsIZPn35ypDuYMBQ7GXFIMf2l6EkzhXuClAgwwAo/JhgHFD0gAy6/tuPQYCfDxwr8kaaYFt7Fu1m4OfhYfimVMAw55gfw8p7X8DhBgLgMPCsk/4v5inCsP/MTYY6w3MMh5kjGZTfzwdrBgGQxm9P/jEcunidwYhJnAGkdu1EL3AyBxsgN5njv/ZrYbDEq+1vwJpg7HP/XjLY6WuiaAZZ9Cj3B2PCJJP/AGGg50aqPsdcAAAAAElFTkSuQmCC"}, {"painted": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABDklEQVR4nGNgGAWM6EFgruH7H0R//HaJ4cajh3B5DTn5//xcemD2yRub4eIs6JpDHHwZ3jx7wXDgFkgTw3+QITDNDmqmDCJSEiCl/2GGMCEbAFKw5sBmOBukCWQoTDMIgORhbAwXHLh1Guy8j98uwTUVTwlm6M1ZC5ZD8hbYmziBuYbv/3K/pv+vHl39D2KDaBAfFj7IgAmbZlA4gICvWwXD5l0dYBoEQOLohjBhc4GekRncySDNIBrEB4kTdMFJpCiCRSNydCLLw0G5XxOG33bOugAWgzkZxkfXA3cBKK6RJdzTDMA2gZyPzEdWCzcA5D9/g2SwAIiNbBAs9SGLgdTC1MFNhJmKTKOLY2MDAL2cm5jSR0hTAAAAAElFTkSuQmCC", "original": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABsElEQVR4nO1SzyuDcRj/fPfObGZrZvNj4k0OFFE0kZywixO3HeSgRFJ2XhE5OYnD5KCQcF6kJhdpJZSMKBR5pZkMYTF99XzZ2wh/gefyPJ/P83w+79P7fIH/YN9/QbfRzU/i91DeotiPb6j9Um0dz5MsKNKa4XucV3ntd3F/bT02D3dxHjNgIlrHyYTEXZZcFOgzUV1SAQTBEyaaZINOm4z29SUUSBlimESu1GZVTPxQcF3M/bjBZOQMgdcVpihRsa7TYcXozAjmegbgv7yA8hYCM98wRMD/vL4rtZl7C9v4wfIp99rGP3JhGyfelFP898vpNrr5gWueL9QOCwGJKRMmnvpWuVKd1/xkYsu2Y2oniEvpCn0tvSITJp5Cp0//3cD3+XfpXJF8o6gbzDIjTLFbwpmUovtq4JHHuEceU8murTU22NoBg8kq8Ev8FYRrjnwsrONQQqtC82WDwPW0IKghP+Uga7aRVT+UiweVrk8T2HlXiuPgIsrSqtQriDPuPQfQZG9H6Gxb1Kth/8cXYmC3kkVsQOGI2UjIaJbm1CDHhGtyztbkcXqFhKlO7iXqd5Z8vRrHgwAVAAAAAElFTkSuQmCC"}, {"painted": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABEklEQVR4nMVSqwoCQRS9LiaLxSAbtMkkEUG3iJiFweIf+C3+hOAfWGRBsIlYxLIIwmLTICIWi3XkjM5wGWetHlju89y9jyH6N3KuIxJSPZ57rafnk42LSlVBFgt12qax9edd8rAn6X5p0eq4I1EhhSIgg9irtagUlpGqTJGAF0DCdDG2OkicDMxWsdW/EAmp2wQJH+zb+aCl8fE8L4SH7Cvi3QGAdt97uFK306f1ZqHloDGiUij1CEQnMggoA/NkqiXI3HYRuA6csN5s6044YMNvTpxZIP3cHmMYHRI2j/9EJKRaThJ7EUjYmduPPAF+Ul+Ose0IbiJ/rq7NT2kLuEv71RXP1e+Ab9bokPxP0HnM4AUBcZqqU8v8twAAAABJRU5ErkJggg==", "original": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABsklEQVR4nMVS3yuDYRR+3n3DjDRM2NhaFBmtiNIaV9yslKu1WO5EWnHhSlEuXa25IBeKkj9ApLa7pZWakpEURT6JyVJYTK/Oq+/rM+bWc3Pe85zzPO+vA/w3WC4xXuLn59knyB9pHGf31LpT7+ZWyYQGfRmWnjdVXp8rnu32YP/0EFeZYiyn3ZxMSDxmqoXNUImuZhcQB1dMdFqDUbMdI7Ft2KRy0Uyi/iKvKiZ+Ph4Tfb+eYCV1icj7LpPltDhup6UCofUFbEzMYevmGvJHEqzsgSEFnvdRnHo3p11nHAF+snPBZ8yLX9EREDzVtf26XIOeIhtCvcNoq2nC5GAQQ+teESknnuoV9vb8BgpWD+K4kW6FmCLlCgoNpfkNYvwM5uoq8V1aUE481aWCwvwGyZeE+J6gewDPLfWM5sFjtDDKCRlXI5OTUfyJ8RI/vwtExWMpj0Y58b8KpuxhPmUP/zDRGuSKSfPtCpH7NUEoZjRpvqZZUZuu833LW40dqpkYpKPXCPqqRpC8TIh19G7ra4cM2KNkwlv2XTRbMmYSMuqlPhXkqLhqY7XOqg4OrbU1Zf0JJEa+2HQ+ZkIAAAAASUVORK5CYII="}, {"painted": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAA1UlEQVR4nGNgGAW0AeV+Tf/NNXz/a8jJ/wfxQTSIDxJHV8uILgBS6KBmCmYfuHUaLo4sdvLGZkacBsBs5OfSA2sqnhLM0JuzFqzx47dLDDcePUTRw8KABSBr9nWrYNi8q4OBIQdkO0j2IYpaJmwGhDj4gmmYZhCNLE7QAD0jM7iTQZpBNIgPEifKABiA+Rfd3xigHEv07Jx1ASwGihVkProeuAtgcQ6TcE8zANsKcj4yHx2ADQD5z98gGSwAi3uYQaAYQbcVRCOnEbDtyKkOWQydj84GAOfrcwJV4fjqAAAAAElFTkSuQmCC", "original": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABb0lEQVR4nGNgGAUUA0Zsghtl0v8/+vGWYcaH5wxX/xxl1Gax/p8hIMkgxyHM4P9kJooeJnTNbuze/+WYBcGKQZpAfJhmkHgmd+R/vC5gZGJm0GKy+C/NLMBgKiXEED21kWFpdj3D6WfvGJ7+/cDAyPeW8cq7G7hd8P/fXwYUzXFbwTSIDxJ/yIbiAOzgmtvy/yssW/6DnH9t2z0wDeKDxEHyQvJGuF0AAiLiogzzzh1neMb8gqEgMBdMg/ggcRBg4+BhwGsACCiz8DG8keUGh5EznzwjiA8CVsYRDMysbAwoBhTKT0LxWMaZfYyNQckMnLxCYP6vP78ZQHyLm9MZX7H9Z3h6ZQ9cD9wFOlzGYAGQhPw3CQaxxS6MZp/1wCHPw8EF5pt+1Ga4c3wlsl0MLCDi8vfdDK6i8QxXHp4Fs/e82gyx4QcD43tmAbALQEDqhwjIEkaQHEgdHIBsh7kAmRZnkv4PSoUgPoiNLAdjAwDg9pHxgjEMxwAAAABJRU5ErkJggg=="}, {"painted": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAA+UlEQVR4nGNgGPRAQ07+PwjjEmPEp7k7Y9b/N89eMBy4dZrh47dLDDcePWQEaeTn0mNwUDNlEJGSwG8ASLG/QTKYDTMEphkmRhDAnGuu4fv/1aOrYBqbtxjw+RVZM7IhIDWM+PwKkkv2qmYAyW28MJfh0JFtDHY2Xgwgb4H8P3dbKwMTSBGIAQIgv4H8CAsoENAzMgNrBgGQZhAA8UHiRPtVA+oaZBprGJjj8SuyAciACcYA+RXkBZAzN+/qANMgPkgcH2CCMYjxKyxcMADIqcg0zKkwPrIX0fXAXYANnLyxmRGmENl25LAAGwCKexiNbiuyHDIA8UHyABVAt1hoUhXuAAAAAElFTkSuQmCC", "original": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABtElEQVR4nGNgGPTAjd37vzaL9X9kMRAfJA5iM+LT/Nxl2v9TNy4yPPrxlmHGh+cMV/8cZQRpzhCQZJDjEGYw09DHbwDIlk4JXYZHf9+DDdn8+TuDLy8nWLMcsyDDrDcP8RvAyMTMoMVk8V+aWYDBVEqIIXpqI8PS7HqG08/eMTz9+4GBke8tIxM+v2JojtsKpkF8kPhDtv8MTDC/ZovKMID8BjMERk+wj2HQlVBnKAjMZYhe5A2mQXyQuOV7lf9gA+IPbwX7CeQ3kCEg14BoEBARF2WYd+44wzPmF2DNIBrEB4nDY4GRgF9B4K0yM6PeA97/moLsjHvevAS7jl9fFhGGIFurFWP/X9t273+1yGQIrRgLjm9eCXUGCXU7sBqcIX7Nbfn/FZYtYA0gzSAaxAeJg+SldVywGsAEYxDy69Mrexi0JdwxLAYbUCg/6b/YYhdGZRY+hjey3GB/OfPJg/kgcSvjCAYdLmMU20F64AZc/r4bLMghYskQ+SMErmj61+WMIIXHzq5gcBWNh6tDNgxswIsvz8Cc3a8Xgqj/oJCf+GIdgziT9H+oGEwODq6+2Ak2CAA6wswzEPCgxwAAAABJRU5ErkJggg=="}, {"painted": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAA+UlEQVR4nGNgGAUYoDtj1n8QZiAHdGfM+v/q0VUwLvdrIsoQJmyC76+dZjhw6zSDhpw86S4p92v6b67hC3cJIUNYsAl+/HYJTC9sO8rgb5DMwMAwF2zIjUcPGdHVMqKHwZtnLxhEpCTA/PgqazDt61bBsHlXB4OdjReGISzoJoI0gwxBDg9kGqcLujNm/YfZ2JuzFmzQmgOb4V5K9qoGG9y5qQ6/C95DYyBEypfBQc0U6ipfuHcO3Dr9/+SNzXBD4AaAbAPZANIM0ojsDRgbmzcYQU4vnZEGNhFX4kH2DrLtIMAE0gyKd6jzYM5EoUGaQa4CaYZZAtMDAAzKjs2gcv1bAAAAAElFTkSuQmCC", "original": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABaElEQVR4nGNgGAUYgG//rP8gzEAO4Ns/6///d83/fz0z+8/dW0iUIUzoAr9/bGb4fuQhw9drdxkYFCRJdwk3yOZkP7hLGEw08RrCgi4QynqYYcHepwy/f7xgELmZwsAdeZ3h65sPEEMePGfE64X44/pghfHLxcCaP+q/ZHgfeZSBwdmU4dcxWaxeYkHmrP+RzcCgy8AgcCaP4e+v6wy/1Y+Cw4OBQQJCiwiBXIHdBXz7Z/0H2fhGfQ7D21+ZDCFW+xjYaiUY+HeaMzDsPc0gK9rMwB3pwYDXC7+RY4CBgUHOYBeDp/RZBr75jQjvJPuheAPuBf4pkxkErVwYvl6TAGtkPK3DwMDIwCAuIsnw9xyqd5ABIyjgFlpeBIeu3GSO/9qvhcGaXr55znBV9C2D038dhv+mvxkWzpGH6Ji7CSUmmECaxWtYwM76+fIPWHD7qwtgGsQHGbRj61WGBP1nYM0Jk0zAamF6AEfJpDjTEO+EAAAAAElFTkSuQmCC"}, {"painted": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABGklEQVR4nGNgGDmgO2PW/3K/pv9EKezOmIWiEMR/9egqGJtr+KLIsaArjK+yBrPfPGv637mpjhHCfgEWe3/tNIaFLNhcAVJ44NZpBg05+f83Hj0EG+LrVgGWO3ljM5gPA4zomkH+BGnevKsDzLez8WIAGQLzv4iUBEPpjDS4PiZsLvj47RKYXth2lMHfIBnsko0X5mJoxhnS3dCARA44EA0yCNmlWMNAREoCHmiw8ECmYRbBXMKEHgOwWAAZBAq4uIK1YC9t2vAL7B10wIIuAIuBEClfBgc1U6hhvnCDD9w6/R/ZhXAD1hzYDHY6SDNII7IifOmACZbqYPELsxU9XGDeQU8HTKDAgCVPkO3YaJDrQAaDNMNCH6YHALt6uATtyGgnAAAAAElFTkSuQmCC", "original": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABiUlEQVR4nGNgGDmAb/+s/9y9hf+JUsi3fxaKQhD//7vm/7+emf1nSPZDkWNCV/hR/yXDG/U5DMi2/T13neH3j80M3488xLCQBV0ApvDrNQkGBgXJ/wwPnjMKs01nYKt1Y2BgkGBgmLuJEa8XuEE2J/shnGyiCXaJZ530f7nJHP/jj+vjD4eESSb/QTaDNMMDDuQSBUmsmpmQOTAF8cvFGERupjCAwuN95FEGBmdThl/HZBkWRr6CqwW5BiMM1v/IZmDQZWAQOJPH8PfXdYbf6kehAScBoUWEGBgePAdbtNDyIiOKC/iQYuDtr0yGEKt9DGy1Egz8O80ZGPaeZpAVbWbgjvTAHwu/kWPAioFBzmAXg/ZrYYaj8xvB3gG5iO2a3//9Z3ZhhgH/lMkMgsutwTaCNDKeZgWLi4tIYqQDkKFwA2AB93jtZXB8e0qfZXD6r8Pw8s1zuCIU78zdxHhV9C3CAFBgiNewgA35+fIPWHD7qwtgGsQHGbRj61WGBP1nYM2gaAa5AKYHAACfzbDk1qCbAAAAAElFTkSuQmCC"}, {"painted": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAA1klEQVR4nGNgGAXDGZhr+P7XkJP/T7bmV4+ugjEhQ5jQBcr9mv5//HYJzF7YdpTB3yCZAWQILoMYkTndGbP+v3n2gkFESgLMj6+yBtO+bhUMm3d1MNjZeDHcePQQRQ8LuokgzSBDYOD9tdMoNE4XdGfM+g+zsTdnLdigNQc2g/kgLyV7VYMN7txUh98FIJsO3DrNECLly+CgZgp1lS/cOwdunf5/8sZmuCEsIJtLZ6QxgmwD2QDSDNKI7A0YG5s3wCaBog1kKogGaYYZgkzDAIgP8gZMDwBaIXOVvYXkbgAAAABJRU5ErkJggg==", "original": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABFUlEQVR4nGNgGAXDGiT7/WdQkPxPtub/75r//3pm9p/BRBOvIUzoAgmTTP4z7D3N8PvHZgaRmykM3JEeDGCX4HANEzIn/rg+WFH8cjGw5o/6LxneRx5lYHA2Zfh1TBZiEBpgQeas/5HNwKDLwCBwJo/h76/rDL/VjzJ8P/KQgYFBAkKLCDEwPHiO3QV8+2f9B9n4Rn0Ow9tfmQwhVvsY2GolGPh3mjOAvCQr2gzxDj4vgPwNsunrtbtgvpzBLgZP6bMMfPMbEd4BxQ6yATB/80+ZzCC43BpsI0gj42lWsAJxEUmGv+euww3HcMFCy4uM4jUs/x+vvczI834y2MafL/8wvHzzHE6DxGHeSdB/BjG4hgVsMQDqt3vFBaYCYgAAAABJRU5ErkJggg=="}, {"painted": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABH0lEQVR4nGNgGAUkge6MWf9BmIEcUO7X9P/Vo6tgjGwIE7oNIIXomjXk5P8fuHWa4f210/id9wpqg7mG739kzcji6BYwwRhvnr2A2/Dx2yWwRhD2N0hmWNh2FC6ODhiROSAbYIoOHdnG4OtWwbB5VweYDzMEZJGIlARD6Yw0sF4W5EACSbx5Zsqw8cJcuGtAtKCWKVgjCIDU4HRBOdwQiC1zt7Uy8HPpgeVCHHzB4sVTguEuArmCBdn5IJv5b+nBnc3AUA23GQRAMZF0TQ7sIhgAGwCyGWYyyN/ozob53UHNlCGuYC2Dg9ojsGHwWECOY1AgghSBDEL3LwiADAGBkzc2g70PNgDEAWmys/FiAEUbiA9SuObAZrjTsdGgtAMAZHW2zPhEK3AAAAAASUVORK5CYII=", "original": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABmElEQVR4nO1RO0hCYRT+rnRFEBLBSJEeWwSFDT0oW2qqoSCowUlBCQoaam8I55YeSxhlS1NLEaVQDr2Gm5KDhURDBuYNKxsiuxV//Od2kdtjqLkDP/9/Dud7nPMD//GrKI8tMH7wlzBPjzMl28rYXVBHYviswBu/oGsd7PH0Ak/7l3gpbvxsT/lQgL+/RNJcr6t/FjBoj7fEWUkheU6q/Jg9PbClA2p9R8KQuKcTFnQZV+bgfAHKYRWMk3YowRxEUx8syUoMmOYhSCJYywvC7UnClmnY6lkT62q+hCCZsbwCcgPY1btzA28JN2LGNAqNM0CRI4b1I2TGikLsOE3s3HZVRZAsWyJt5GSwYxe3ygjydSE8uGTamf4X/P0sM21FOFSDe8+B2rQ0hV5nHNVNUWr57ieIgP44mANLjFJRa+KLrbQ51GVJIhFxR9ZVNyxzs1SnHWjMfFbsXMGCNiACeAO7gCRSo5y/RretAbIzjpQxisxakZaojrC4LtCsHVfwTTgp97my2N5MEfBZfqW2rZsTurXce+Ri7yN70b86mCnvAAAAAElFTkSuQmCC"}, {"painted": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABOElEQVR4nGNgGGjAiMzJctH5/+4bC5y/4tgFxggrg/8wvhDXH4Zpe66g6GGCMRbkBYAVTlqxFC6pIScP1wwTh6nDMGDHmQcM+259ZtjWUw226cKT9wyHjmwD0yA+SBwkD1KH0wsacvL/ndR4Gcy0VMD8jg3nGSoCDMHsU9fugA248eghdi9oyMn/3zirEazZq6QVxRYQHyQOkkf2FooByIpBzgXZDrMZxEc3FMMAJzVeMP3+2mkGS68AsFP5ufTAoQ7ig8SR1WEFWS46/2/uWPAfRIP45hq+/7GJ4wVZSIpA/i33a/oPMgiXZiZkDkgxL1cY3GYQOHAL4nT0BAQDLMgcmGIHNVMQBTcExHdQM/3fuakOwxAUF5y8sRmsAGQQ1BAwDTMYJ0B2MowP8j8yjU89TkNgGJ86AOUtnz/31gZTAAAAAElFTkSuQmCC", "original": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABcElEQVR4nGNgGGjAiMx5Wyf9/+aTdwxfvn1n+PiDgSF0AwPj6gCG//wcDAw8XJwM6jJCDMJNT1H0MMEY36Y7/wfRWjPnghWDNHW6ccM1g8SR1WEYsHXnXoblx58ysM2Zy/Bf+SfD+XfcDOlbZ4NpEB8kDpIHqcPpheV+DP/lzJkY5MUgwktXczBEh/4Asx+++s/w6OQ/hshNqHpQNP+6qfH/4yrx/x9+LwPT4jUsKHyQPEgdVi+AwQ8+hv+B/QyM6wsZZsz5Aha6cvs1mA8SB8njBEdbmf7/emb2/9dFM7BNIDG5yRxgGsQHiz8z+w9SR9CQo1BFMAPQxfGCo0iKQGEQulr3f8IkE5yamZA5IMWznHQZQBpgYtzP2RlevnnOYF39j5GgAdzP2Rn2n7nJ8N/0N4NnnfR/dnEWsGYxTxGw4QQNWJB3hlH7tTDYEB5dIbAYSDOIjxeAbEPng/wPCkQQjU2eKENABqCLI4cPiA8AUTHO5IGLlnkAAAAASUVORK5CYII="}, {"painted": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABBUlEQVR4nGNgGAWMyEGQ5aLz/903Fjh/xbELjBFWBv9hfCGuPwzT9lxB0cMEYyzICwArnLRiKVxSQ04erhkmDlOHYcCOMw8Y9t36zLCtpxps04Un7xkOHdkGpkF8kDhIHqQOGTCixyLI1ooAQzC7Y8N5BmT2jUcPMdQzYdPsVdIK5vNz6YFpEB8kjuwlrAY4qfEyWHoFMLy/dhpsIwicunYHzAeJg+TxGgADE3t6wM79+O0SAy9XGJhPNMhy0YE7E+Rkcw3f/+jiyIARmQNSfPLGZsZyv6b/B26dhos7qJkydG6qwwhADANghsA0gQxBpnEZAteEzIc5H9kbuNTjNASG8akDAOrwgfrV9G+gAAAAAElFTkSuQmCC", "original": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABRElEQVR4nGNgGAWMyEHwtk76/80n7xi+fPvO8PEHA0PoBgbG1QEM//k5GBh4uDgZ1GWEGISbnqLoYYIxvk13/g+itWbOBSsGaep044ZrBokjq8MwYOvOvQzLjz9lYJszl+G/8k+G8++4GdK3zgbTID5IHCQPUocMGNFjcYorw/+AMGYwe+lqDobo0B9g9oZVfxlydmOqRwHL/Rj+f1wl/v/D72VgWm4yBwofJI+qA8kLICBnzsTAqS7PwHWviWHGnC9gsSu3X4P5IHGQPF4DwECUgeH0mlsM5bu+Mv58+Ydhgpo2mA8SJwocbWWCO1O8huV/wiST/+jiOEECVHH8cf3/nnXS4DAA0SA+Lj0YoQrScFX0LYO5hCrDyRe3GRxN1Bn2n7kJ5q8OvYw9FmA2IxsCcj7IBSAaxMenHq4JnQ/zAj51AD44mYJ3tnQ7AAAAAElFTkSuQmCC"}, {"painted": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAA60lEQVR4nGNgGAUUA0ZsghFWBv9h7BXHLjCi85HVMqFrznLR+T9pxVI4X0NOHq4ZJA6Sx2vAvlufGbb1VDMIcf1huPDkPcOhI9vANIgPEgfJE/SChpz8/4oAQzC7Y8N5BmT2jUcP8XtBA6rZq6QVzOfn0gPTID5IHNlLWA1wUuNlsPQKYHh/7TTYRhA4de0OmA8SB8kTBFkuOv9hgQWzEVkMrwvMNXz/T9tzhZGXKwzFCyA+SBxdPdZABBkCoh3UTBkO3DqNQnduqsPUA9OALgZyPjKNTQ8TiHHyxmYMU0FiMOeDaBAfpgnZMABOMHJvqotppgAAAABJRU5ErkJggg==", "original": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABFklEQVR4nGNgGAUUA0ZsgseSOP9/+fad4eMPBobQDQyMqwMY/vNzMDDwcHEyWM37jqKHCV3z2zrp/1oz54IVgzR1unHDNYPEQfJ4DVh+/CkD25y5DP+VfzKcf8fNkL51NpgG8UHiIHmCXpjiyvA/IIwZzF66moMhOvQHmL1h1V+GnN3Y9cDBcj+G/x9Xif//8HsZmJabzIHCB8nj9YKcORMDp7o8A9e9JoYZc76Axa7cfg3mg8RB8gTB0Vam/yAMYovXsPxHF8MLEiaZgBXFH9cH0yAvIPPRAdYA8ayT/n9V9C2DuYQqw8kXtxkcTdQZ9p+5CeavDr2MqQekAZsYyPkgF4BodDVwPjbNyIpABsDUINMwrwIAUkaJEdL9SawAAAAASUVORK5CYII="}, {"painted": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABTklEQVR4nGNgGGjASEhBlovO/3ffWMDsFccuMEZYGfwHsYW4/jBM23OFkYmQ5oZ5K8GKQQBZM0gcJM+Ez4B9tz4zbOuphvMnrVgKZ4PEQS5jJORMkCEVAYZguR1nHjB4mCjA2SC1TPicCdPsVdIKlrv/ThZMg/ggg0BqmUA243ImCFh6BTC8v3YabCMInLp2B8wHiYMsYYTZiuw0GLtjw3kGJzVeeHjwc+kxfPx2CS4GspwJphmbM0HOB2kE4RuPHoItA9EgPkgzOAyEuP7gdSbINphmGADxjfWyUOM7y0UHHHjmGr7/0cW6M2ahyIH45X5NYDYTiAFKUYoqeSiBB+KDxEHsNQc2ww0BqQfxYQCsAGayg5opw4FbpxlCHHzBmkD8zk11KGpg6mDicL8hK4CBkzc2w+VBNoMMh4mD1INoJphGZMXY+OiaQa4A8QH4CeFruN/oXgAAAABJRU5ErkJggg==", "original": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAB1UlEQVR4nMVSSyuEYRg932dixiULw0eKhVwikUSxYqEkYvHZSKQk8QOIZiGULSn3jVBmY+FWksglUQhpKAs1mFyiJjPjMq+eh3caC2Pp2zzPOe8553ne3g/470/5S7DdYBLOFxee3YA+B8VaCRFpBMJDTSiYcClqIPODJV6kD4+zmEx9JWE+M/F0rgYKsMzbETw2DpHkwcFjGJoWRrkSJn5mx/51hUBrTh260N4cxIFTViNqdDf3c7MfaF2BogZak8y9bRrC6ycREWnGYPkHV8K1jRpmKiBUWuO3Na+dgCk1EaGXXRgac/Lkk4s7xsQn5Ksw0BrAqqisDkKi7sZwWeP3ml8PtDe/z/Xq3guPw4DpRS+Ac+Y2103gNZ5nNfH0Ns01YcD4A1elQLTkQJBB6zRwJUxX5ZStHlW8HuWJV1sakxTAnC2Neerlq9CZ7Ot2snw9SCSFcoo/J8UygLBuzeRere/PFYUdXmWkOJPDQjQDV8LEU7+8cOoLIePavs03nAWllnhxGv2A/Nhk7N5eoCg3FSQibNWPWUObyXB/nv/EpS67knEXhY2jMxbQRMJSxENisrl6HO/M01AOkA2F5Kgai6gS9v+tHfc3bHZ0v7NZM8cx/wkM6QXTXPDM1QAAAABJRU5ErkJggg=="}, {"painted": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABEklEQVR4nGNgGAUUA0ZkTnfGrP9vnr1gOHDrNMPJG5vhcuYavv8d1EwZRKQkGEpnpKHoQdEMUgjCrx5d/a8hJ/8fJA6iQXyYHEgdAzagISf/Hxnf3LEAhUbGyPoYsRlkICPIIMT1h6Fh3kqGhqRwhnffWBguPHnPcOPRQwz1jOgCC/IC/lt6BTAc37aB4foDIwZNhXMMMH7CpA3Y/Y8MQP4FYZDTQX4G0TAxBiyACZvg+2unwTaCQh5Eg/hEgVePrv4HeQGEQXyQC0A0TAybK1BcsK2nGuzP17+8wNEKMwTEB2GQPFYDyv2awIphgbTmwGa4ghAHXzANEoPJw9RjuADmZFAqBKVIGABpRk6ZMAAyCADzPq4BZkSGxAAAAABJRU5ErkJggg==", "original": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABI0lEQVR4nGNgGAXUBTej6/6fUQ763ylk/B9ZHMQHiYPk8WruFDIG41/PzP7nsiuDFYNoEB8mh9MQS0bB/yAM0uDLLPH/23RnFBokDlOD1xuWjIL/l+jx/L/oJgu2GUSD+Lg0MqILnC/V/q/oIMZw/8ArBn+5uwwbHykzwPiG3Vcx1DOiC/x/1/z/94/NDN/OczOoHz/McNPSloHL8CsDK4cvA6NQLYZ6JmzOAmkG2cguzgKmQXyiwP93zf9BXgBhEF+8hgVMw8RA8ni9AFIE8mfoat3/XDJMDDu2XgWLe3hrM3x78o+h6tQ/jHAAeyFhkgnYZJjkoYvXwRqQNYPEYPIw9XADXr55DubAnPyy5Q/jl8vvIOEB1QwSg2mCqfesk/4PAD9osMzQgCkpAAAAAElFTkSuQmCC"}, {"painted": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABY0lEQVR4nGNgGGjAiEuiO2PW/zfPXjAcuHWa4eSNzXB15hq+/x3UTBlEpCQYSmekMeLUDFIIwq8eXf2vISf/HyQOokF8mBxIHQM2AFKIjG/uWIBCI2NGfM4FKTCQEWQQ4vrD0DBvJUNDUjjDu28sDBeevGe48eghI0HnRlgZgG1dkBcAdi6IhvEJOjfCygBsIAgjewEmBtPPBHIKzDkg507s6WE4dGQb3IL3104z1DdNYPA3SGY4vm0DmI8VLEByHsx2EA3CIPlyvyYwDZIHYWRXgAGyc2EakZ0LMwAGYOHAhCwIch7ImfIiQQweJgoozgXFEDJImLQB7G0WmO3beqrhEuYaf/93btrMuICB4T/Dtg1geV+3CrA8LPHAUiGYADkHpBEmCUsTIQ6+YE2ibNsYrj8wAidfEFhzYDM8vaCkZVBaAGkCKYBphimG5QH0xAYOA5AkiAZJgGyHAWSbYACdDwA0FSx0tYuUygAAAABJRU5ErkJggg==", "original": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABrElEQVR4nGNgGLTgZnTd/zPKQf87hYz/I4uD+CBxkDyIz4hL84btW8HswivMDMWKbxkm/7zLmMuu/L/3vjBDv85fsFyApzd2AywZBcGmm7AJMTz485Vh5RRthvCcq3BagYWb4cyvd4Sda8ko+H+JHs//i26y/389MwPTID7MArAXbuJxrpTkfYbMqfYM9w+8YuB6FszwTWotg6KDGJhv2H0V4npLRkGwiSANvswS/79NdwbT7QpM//+/awbb/GGrI1gNiAbxQeIwFzAd//+eEYRBfgrX/sJwe/0thrWP5Rhk+bjACr6d52bYUnma4emk72CbQXys4HypNtgGEA2zHeRfEAbJy03mANMgeRBGdgUYIDsXZABII7JzYQbAAMgQEM2ELAhyHsiZ04vZGLTd5VGc+/PlH2SliEBkgNoOcxqIL17DguFcmFj8cf3/oat1EdEIUwgyESTBJcPEsP/MTbCNHt7aDN+e/GOoOvWPwV/uLoOjiTqYf+jidYaXLX/AesFegDkHJAFSgKwZJAaSB4kxnmZF0Qw3AOY8kMSXy5Akim4TWP7NcxQ+SAwAhq4uCLnbBqwAAAAASUVORK5CYII="}, {"painted": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABAElEQVR4nGNgGAUDDxjRBbozZv1/8+wFw4FbpxlO3tgMlzfX8P3voGbKICIlwVA6Iw1DH1wzSCEIv3p09b+GnPx/kDiIBvFhciB1DNiAuYYvWBMM39yxAIWGYZA6rAZoINkYYWXwP8tFB2wziAbxkeVhehixGbQgL+C/pVcAw/FtGxiuPzBi0FQ4xwDjJ0zagN3/yABkKwiDnA5yLoiGiaEoZGBgYEIXgCl6f+002EZQyINoEB9ZHicAKQB5AcZHDjCQOLoBcP+U+zX979xUxwhSBPInLKrWHNgMlg9x8AXTomzbwOECUgv2AkgjiAFKOCA2LJBgGpE1g8SQAxGkHgBlNa3LHDORewAAAABJRU5ErkJggg==", "original": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABDklEQVR4nGNgGAWDENyMrvt/Rjnof6eQ8X9kcRAfJA6Sx6u5U8gYjH89M/ufy64MVgyiQXyYHE5DOoWM/1syCoI1+jJL/P823RmFBomD5NFdBwcgSRi9RI/n/0U3WbDNIBrER5aH6WFkwALOl2r/V3QQY7h/4BWDv9xdho2PlBlgfMPuqyh6GLEZ8P9d8//fPzYzfDvPzaB+/DDDTUtbBi7DrwysHL4MjEK1KHqYsGkG0SDNIBvZxVnANIiPLI8TgBSAvADji9ewwNkgcZwGJEwyAUvANIeu1v0ff1z/P8gAEAaxQWIgeZhasBdgnO2vLoANgQXSoYvXGb49+QdW5OGtDWaDxEDyL988h1sKAAT2rU/ZznPMAAAAAElFTkSuQmCC"}, {"painted": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABL0lEQVR4nGNgoBAwogt0Z8z6/+bZC4YDt04znLyxGS5vruH730HNlEFESoKhdEYahj64ZpBCDTn5/68eXQXTIHFkPkgepI4BGzCHaobhmzsWoNAwDFIH08OE1SQGBgYDGUGGiT09DIeObAPTID42wIjMAZl+49FDxgV5Af8tvQIYjm/bwHD9gRGDpsI5Bhg/YdIGRpg6rCYuyAsA+xeEQU4HORdEw8RA8jhdAAIgRSD6/bXTGC4Q1DIFqxGT08ZuOwig21Lu1/Qf3XUM+MACqGZYVCEbgCxPMBbWHNgMNwTZQHTAiMsAkM2gVAcyKMTBFyyGLQUy4TKgc1MdIyhJ4zIcwwB0v4IAKD8gewkbQHEBzBAQDcKwzARyCYiNbAmMzYTNZpDzYYpAORCXC0HiACV4yb6tEhhwAAAAAElFTkSuQmCC", "original": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABV0lEQVR4nGNgoDa4GV33/4xy0P9OIeP/yOIgPkgcJI9Xc6eQ8f9cduX/v56ZgWmQODIfJI9sCBOyARu2b2V48vUDmB0s+4ihc4ICgy+zxH8QDeKDAEgepA6rASBw5tc7MA7X/sJwe/0thrWP5cA0iA+TwwksGQXBTjtfqv3/w1bH/yBabjLHf2Q+sjqs4Hyp9v//75rBfgZpEq9hAdMgPkgcZghOLxhURoDpb+e5Ge4feMXALs4CpkF8ZHmc4D+aLSAvoLsOrwHnoZrjj+v/RzcAWR6nF2Bgx9arcENAAJmN1wDD7quMIBrk929P/jH8fPkHRTNMHqcBDFDwKPcH48kXt+F8kGEw4FknjZkSEyaZYDgRZDtM86GL1+Hi4iKS2F0AMxlEgwx82fIH7FyQS0BsZJthbCYY4+Wb5wxXRd+CJbc3PWUE8UFyoLDQfi0MZsPkQXIwAABZiuIQXXITewAAAABJRU5ErkJggg=="}],

  build(THREE, scene) {
    const updates = [];
    this.plants = [];
    this.original = false;
    const flowerMaterials = this.addFlowers(THREE, scene);
    updates.push(this.addGlyphs(THREE, scene));
    updates.push(this.addSparkles(THREE, scene));
    return {
      update: time => updates.forEach(update => update(time)),
      onModelClick: (container, original) => {
        if (window.BEACON_UI) return window.BEACON_UI.show(container, original);
        const script = document.createElement('script');  // the screen's code loads on the first click
        script.src = 'art/beacon/ui.js';
        script.onload = () => window.BEACON_UI.show(container, original);
        document.head.append(script);
      },
      setOriginal: original => (this.original = original, window.BEACON_UI && window.BEACON_UI.setOriginal(original), flowerMaterials).forEach(m => {
        m.map = original ? m.userData.original : m.userData.painted;
        m.needsUpdate = true;
      }),
    };
  },

  pixelTexture(THREE, url) {
    const texture = new THREE.TextureLoader().load(url);
    texture.magFilter = THREE.NearestFilter;
    texture.minFilter = THREE.NearestFilter;
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  },

  addFlowers(THREE, scene) {
    const materials = this.flowers.map(f => {
      const material = new THREE.MeshBasicMaterial({side: THREE.DoubleSide, alphaTest: 0.5});
      material.userData.painted = this.pixelTexture(THREE, f.painted);
      material.userData.original = this.pixelTexture(THREE, f.original);
      material.map = material.userData.painted;
      return material;
    });
    const plane = new THREE.PlaneGeometry(12, 12).translate(0, 6, 0);
    let seed = 7;
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const spots = [];
    for (let tries = 0; spots.length < 40 && tries < 4000; tries++) {
      const angle = random() * Math.PI * 2;
      const distance = 14 + random() * 46;
      const spot = new THREE.Vector2(Math.cos(angle) * distance, Math.sin(angle) * distance);
      if (spots.every(other => other.distanceTo(spot) > 11)) spots.push(spot);  // keep plants a block apart so they do not grow into each other
    }
    for (const spot of spots) {
      const bush = new THREE.Group();
      const KIND_ORDER = [1, 0, 2, 3, 4];  // purple, blue, green, orange, red: neighbours that blend, round the ring
      const turn = (Math.atan2(spot.y, spot.x) / (Math.PI * 2) + 1 + (random() - 0.5) * 0.12) % 1;  // a little jitter blurs the borders
      const kind = KIND_ORDER[Math.floor(turn * KIND_ORDER.length)];
      const flower = kind * 4 + Math.floor(random() * 4);
      const material = materials[flower];
      for (const turn of [Math.PI / 4, -Math.PI / 4]) {  // two crossed planes, as plants are drawn in the game
        const quad = new THREE.Mesh(plane, material);
        quad.rotation.y = turn;
        bush.add(quad);
      }
      bush.position.set(spot.x, 0, spot.y);
      bush.rotation.y = random() * Math.PI * 2;  // each plant turned its own way, so the crossed planes read as depth
      bush.scale.setScalar(0.8 + random() * 0.4);
      scene.add(bush);
      this.plants.push({position: bush.position, kind});  // four flowers per picture, one picture per kind
    }
    return materials;
  },

  glowTexture(THREE, draw) {
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const context = canvas.getContext('2d');
    draw(context);
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  },

  glyphTexture(THREE, index) {
    return this.glowTexture(THREE, context => {
      context.strokeStyle = '#ffffff';
      context.lineWidth = 5;
      context.lineCap = 'square';
      context.shadowColor = '#ffffff';
      context.shadowBlur = 14;
      let seed = index * 97 + 13;
      const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      context.beginPath();
      for (let stroke = 0; stroke < 3; stroke++) {  // a few straight strokes on a 4x4 grid make a rune
        const x = 14 + Math.floor(random() * 4) * 12;
        const y = 14 + Math.floor(random() * 4) * 12;
        const horizontal = random() < 0.5;
        context.moveTo(x, y);
        context.lineTo(horizontal ? x + 12 + Math.floor(random() * 2) * 12 : x, horizontal ? y : y + 12 + Math.floor(random() * 2) * 12);
      }
      context.stroke();
    });
  },

  addGlyphs(THREE, scene) {
    const textures = Array.from({length: 12}, (_, i) => this.glyphTexture(THREE, i));
    const glyphs = [];
    for (let i = 0; i < 16; i++) {
      const material = new THREE.SpriteMaterial({map: textures[i % textures.length], transparent: true, blending: THREE.AdditiveBlending, depthWrite: false});
      const sprite = new THREE.Sprite(material);
      sprite.scale.set(4, 4, 1);
      sprite.userData.offset = i / 16;
      sprite.userData.lastLife = 1;
      sprite.userData.angle = Math.random() * Math.PI * 2;
      scene.add(sprite);
      glyphs.push(sprite);
    }
    const glyphFrom = new THREE.Color();
    const glyphTo = new THREE.Color();
    return time => {
      for (const sprite of glyphs) {
        const life = (time * 0.2 + sprite.userData.offset) % 1;  // each glyph rises for about 5 s, then starts over
        if (life < sprite.userData.lastLife) {  // a new glyph: new rune, new place on the outer ring
          sprite.material.map = textures[Math.floor(Math.random() * textures.length)];
          sprite.userData.angle = Math.random() * Math.PI * 2;
        }
        sprite.userData.lastLife = life;
        const radius = 11 * Math.pow(1 - life, 1.5);  // from the edges in to the middle while rising
        sprite.position.set(Math.cos(sprite.userData.angle) * radius, 12 + life * 40, Math.sin(sprite.userData.angle) * radius);
        const stops = this.original ? ['#ffffff', '#0abbff', '#3df570'] : ['#ffffff', '#b99ad0', '#8b689a'];
        const color = life < 0.45 ? glyphFrom.set(stops[0]).lerp(glyphTo.set(stops[1]), life / 0.45) : glyphFrom.set(stops[1]).lerp(glyphTo.set(stops[2]), (life - 0.45) / 0.55);
        sprite.material.color.copy(color);
        sprite.material.opacity = Math.min(1, life * 6, (1 - life) * 4);
      }
    };
  },

  // The flowers' own particle (LumenRP particles/flowers/*.particle.json): a 9-frame flipbook stretched over
  // a 1-1.4 s life, from a one-block box around the plant, tinted along each flower's gradient, added light.
  spirkle: 'data:image/png;base64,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',
  sparkleColors: {
    original: [['#017dd9', '#0ae0ff'], ['#5f01d9', '#ca00ff'], ['#34d901', '#ffbd0a'], ['#d95201', '#ffbd0a'], ['#d9015e', '#ffe200']],
    painted: [['#774e82', '#b99ad0'], ['#5a3a6a', '#8b689a'], ['#8b689a', '#d9b8a0'], ['#6a442c', '#d9b8a0'], ['#583a30', '#eae2d5']],  // the avatar's palette
  },

  addSparkles(THREE, scene) {
    const FRAMES = 9;
    const sheet = new THREE.TextureLoader().load(this.spirkle);
    const frames = Array.from({length: FRAMES}, (_, i) => {
      const frame = sheet.clone();
      frame.magFilter = THREE.NearestFilter;
      frame.minFilter = THREE.NearestFilter;
      frame.colorSpace = THREE.SRGBColorSpace;
      frame.repeat.set(1, 1 / FRAMES);
      frame.offset.set(0, 1 - (i + 1) / FRAMES);  // frames run top to bottom
      frame.needsUpdate = true;
      return frame;
    });
    const sparkles = [];
    for (let i = 0; i < 35; i++) {
      const material = new THREE.SpriteMaterial({map: frames[0], transparent: true, blending: THREE.AdditiveBlending, depthWrite: false});
      const sprite = new THREE.Sprite(material);
      sprite.scale.setScalar(3.2);  // 0.1 half size in the particle = 0.2 block
      sprite.userData.born = -Math.random() * 1.4;
      sprite.userData.life = 0;
      scene.add(sprite);
      sparkles.push(sprite);
    }
    const from = new THREE.Color();
    const to = new THREE.Color();
    const respawn = (sprite, time) => {
      const plant = this.plants[Math.floor(Math.random() * this.plants.length)];
      sprite.userData.kind = plant.kind;
      sprite.userData.born = time;
      sprite.userData.life = 1 + Math.random() * 0.4;
      sprite.userData.velocity = new THREE.Vector3(Math.random() - 0.5, Math.random() * 0.6 + 0.2, Math.random() - 0.5).multiplyScalar(4);
      sprite.position.set(plant.position.x + (Math.random() - 0.5) * 16, 4 + Math.random() * 10, plant.position.z + (Math.random() - 0.5) * 16);
      sprite.material.rotation = Math.random() * Math.PI * 2;
    };
    let last = 0;
    return time => {
      const step = Math.min(0.1, time - last);
      last = time;
      for (const sprite of sparkles) {
        const age = time - sprite.userData.born;
        if (age >= sprite.userData.life) {
          respawn(sprite, time);
          continue;
        }
        const t = age / sprite.userData.life;
        sprite.material.map = frames[Math.min(FRAMES - 1, Math.floor(t * FRAMES))];
        const colors = this.sparkleColors[this.original ? 'original' : 'painted'][sprite.userData.kind];
        sprite.material.color.copy(from.set(colors[0])).lerp(to.set(colors[1]), t);
        sprite.material.rotation += step * 5 * Math.PI / 180;
        sprite.position.addScaledVector(sprite.userData.velocity, step);
      }
    };
  },
};
