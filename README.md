# Menú digital de Akymbo Café

Cada cambio que se guarda en la rama `main` se publica solo, en la misma liga: https://edroakh.github.io/akymbocafe/ Los chips NFC y los códigos QR no se tocan.

## Cambiar un precio

1. Abre `index.html` y busca el producto por su nombre.
2. Cambia el número:
   - Un solo precio: `{n:'Clásicos', p:95}`
   - Mediano y grande: `{n:'Dirty Chai', p:'75/85'}`
3. Si el producto sale también en recomendados o en el pase de abordar, cambia ahí `price` o `drinkPrice`.
4. Guarda (Commit). En un par de minutos aparece en la liga.

El banner de Traveler Season (`img/banner-traveler.webp`) es una imagen y lleva precios dibujados.

## Cambiar una foto

Reemplaza el archivo en `img/slots/` con el mismo nombre, en formato webp.

## Video de Bebidas

Si existe `img/menu-bebidas.mp4`, se reproduce en la sección Bebidas. Si no, se muestra una foto de los vasos.

## Historias y ligas por ciudad

- Cada ciudad cuenta una historia de unos seis segundos, sin voz, y luego se abre el menú con su bebida.
- Con ciudad en la liga: `?ciudad=tokio`. En minúsculas y sin acentos. Sin ciudad, sale una de las historias listas.
- Historias listas: tokio.
- Si la ciudad todavía no tiene historia, se abre el menú con su bebida arriba: paris, londres, roma, madrid, cdmx, lisboa, nuevayork, seul, chamonix, belgica.
- Cualquier otra ciudad abre el menú normal.
- Las historias están en `viaje.js`, en `HIST`: `textos` son las frases con sus segundos, `dibuja` es la escena y `mueve` la animación.
- Los datos de cada pase (vuelo, puerta y hora) están en `viaje.js`, en `PASE`.
- La bebida o antojo de cada ciudad está en `index.html`, en `VJ`.
- La clave interna `japon` es Seúl. Tokio es `tokio`.

En Shopify (Contenido, Menús, Redirecciones de URL) cada pase impreso tiene su redirección, por ejemplo `/tokio` hacia `https://edroakh.github.io/akymbocafe/?ciudad=tokio`. Si algún día el menú cambia de casa, solo se cambia ahí el destino. Lo impreso no se toca.

## Importante

No borres las redirecciones de Shopify ni cambies el nombre del repositorio: de eso dependen los pases impresos.
