# Image Assets

All photography on the site is **the client's own**, currently hosted in their WordPress media library. The designs reference them through an image proxy (`https://images.weserv.nl/?url=thepigbaron.com.au/...`) only so the prototypes render without re-hosting.

**For production:** download each file from the real source URL below and move it into the client's own CDN / media library, then update the references. (These could not be bundled into this package automatically - the build environment can't fetch external binaries. Easiest route: have the client export their WordPress Media Library, which contains all of these originals.)

Source base: `http://thepigbaron.com.au/wp-content/uploads/`

## Carousel / hero & card photography (`/carousel/`)
| File | Used on |
|---|---|
| `carousel/pbroast2.jpg` | Home hero, Our Pigs story, DIY feast, Gallery |
| `carousel/pbroast3.jpg` | About hero, Roman Feast, What-we-do, Gallery |
| `carousel/pbclassic.jpg` | Feasts banner, Southern Cross, Blog featured, About, Gallery |
| `carousel/pbmarketstall.jpg` | Market Experience, Markets, Gallery |
| `carousel/brekky-roll.jpg` | Markets, About markets card, loyalty-card blog, Gallery |
| `carousel/lamb-roll.jpg` | Onassis feast, Gallery |
| `carousel/lerishes.jpg` | Menu banner, Tailor Your Own, 7-mistakes blog, Gallery |
| `carousel/vietroll.jpg` | Gallery |
| `carousel/pbbrekky.jpg` | Contact banner, top-5 blog, Gallery |
| `carousel/market1complr_03.jpg` | Gallery |
| `carousel/market1complr_06.jpg` | Gallery |
| `carousel/market1complr_09.jpg` | Wedding feast, Gallery |
| `carousel/market1complr_12.jpg` | Gallery |
| `carousel/market1complr_28.jpg` | Gallery |
| `carousel/market1complr_29.jpg` | Gallery |
| `carousel/market1complr_31.jpg` | Gallery |

## Other images
| File | Used on |
|---|---|
| `melandaparkpig-300x234.jpg` | Our Pigs story, About markets/pigs split (free-range farm photo - ideally re-shoot/replace with a higher-res original) |
| `wedding.jpg` | Wedding feast hero |

## Notes
- Several references add a `&w=` width parameter (e.g. `&w=700`, `&w=900`, `&w=1400`) for responsive sizing via the proxy. In production, generate proper responsive image sizes from the originals instead.
- The `melandaparkpig` and a few `-300x...` references are low-resolution WordPress thumbnails - request the full-size originals from the client for hero use.
- **Logo:** the "P" mark is pure CSS (no asset). If the client has a vector logo, substitute it.
- **SBS "as featured on":** rendered as a text badge - replace with the official SBS logo only with appropriate permission.
- **Fonts** (not images, but assets to self-host): Bricolage Grotesque, Hanken Grotesk, Space Mono - all from Google Fonts.
