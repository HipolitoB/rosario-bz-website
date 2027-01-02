# rosario-bz-website

[![CI](https://github.com/HipolitoB/rosario-bz-website/actions/workflows/ci.yml/badge.svg)](https://github.com/HipolitoB/rosario-bz-website/actions/workflows/ci.yml)

## About

`rosario-bz-website` is the digital storefront and school-uniform catalog for **Rosario BZ** (*Deán Funes 595, Salta Capital, Argentina*), live at [`https://rosariobz.com`](https://rosariobz.com).


## Preview

![Rosario BZ Storefront Preview](assets/storefront-preview.png)

## Features

- **School Uniform Catalog:** Organizes student uniforms by institution (`Nuestras Escuelas`) alongside `Básicos Escolares BZ`, `Accesorios BZ`, and `Línea Ciudadela`.
- **Customer Information:** Includes exchange/return policies (`Cambio y devolución`), garment care instructions (`Cuidados de lavado`), and WhatsApp order reservation links.
- **Automated Verification:** Includes unit tests and GitHub Actions CI checks in `.github/workflows/ci.yml`.

## How to Use

### Local Preview

```bash
python -m http.server 8000
```
