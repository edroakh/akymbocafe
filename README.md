# Menú digital de Akymbo Café

Cada cambio que se guarda en la rama `main` se publica solo en Vercel, en la misma liga. Los chips NFC y los códigos QR no se tocan.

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

## Importante

No cambies el nombre ni el dominio del proyecto en Vercel: de eso depende la liga de los chips NFC.
