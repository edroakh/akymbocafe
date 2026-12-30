# Menú digital de Akymbo Café

Cada cambio que se guarda en la rama `main` se publica solo, en la misma liga: https://edroakh.github.io/akymbocafe/ Los chips NFC y los códigos QR no se tocan.

## Cambiar un precio

1. Abre `index.html` y busca el producto por su nombre.
2. Cambia el número:
   - Un solo precio: `{n:'Clásicos', p:95}`
   - Mediano y grande: `{n:'Dirty Chai', p:'75/85'}`
3. Si el producto sale también en recomendados o en el pase de abordar, cambia ahí `price` o `drinkPrice`.
4. Guarda (Commit). En un par de minutos aparece en la liga.


## Cambiar una foto

Reemplaza el archivo en `img/slots/` con el mismo nombre, en formato webp.

## Video de Bebidas

Si existe `img/menu-bebidas.mp4`, se reproduce en la sección Bebidas. Si no, se muestra una foto de los vasos.

## Español e inglés

El menú abre en el idioma del celular (inglés si no está en español) y el botón ES / EN lo cambia. Todo está en `idioma.js`: a la izquierda el texto en español, igual que en `index.html`, y a la derecha en inglés. Si agregas o cambias un texto en español, actualízalo ahí; lo que no esté en la lista sale en español. Los precios son los mismos en los dos idiomas. Los pases del resultado en inglés son las imágenes `img/pase-*-en.webp`. Para probar: `?lang=en`, `?lang=es`.

## Portada según la hora

Con la hora de CDMX: de 5:00 a 12:59 abre con desayunos, de 13:00 a 17:59 con imperdibles y alimentos, y de 18:00 en adelante con postres, "Algo para cenar" (los alimentos) y bebidas. Imperdibles sale siempre, primero a la hora de comer segundo en la mañana y cuarto en la noche. No se esconde nada, solo cambia el orden. Horarios, saludo y orden están en `index.html`, en `horario()`; los productos, en `imperdibles()` (nombre y precio salen solos del menú). Para probar: `?hora=9`, `?hora=14`, `?hora=19`.

## Despegue y ligas por ciudad

- Despegas viendo por la ventanilla, se abre a un paisaje de la ciudad (1080 x 1360, lo demás es degradado), dice "Bienvenido a bordo" y unas nubes dan paso al menú. Son unos siete segundos, sin voz, con sonido de cabina (`viaje/motor.mp3` y `viaje/ding.mp3`). En el teléfono el sonido entra al tocar la pantalla.
- Con ciudad en la liga: `?ciudad=tokio`. En minúsculas y sin acentos. Sin ciudad, sale uno de los paisajes listos.
- Ciudades listas: tokio, paris, londres, roma, madrid, cdmx, lisboa, nuevayork, seul, chamonix, belgica.
- Liga única para QR y NFC: `akymbocafe.com/menu`. Toca un destino al azar y en el mismo teléfono no se repite hasta que salieron los once.
- El paisaje sale de día (7:00 a 18:59) o de noche según la hora real de esa ciudad, y la bienvenida muestra esa hora. Para fijarlo: `?ciudad=tokio&luz=dia` o `luz=noche`. Los colores de día están en `viaje.js`, en `CD`, y las zonas horarias en `ZONA`.
- Ligas por ciudad en Shopify, para QR y NFC: `akymbocafe.com/` más la ciudad, por ejemplo `akymbocafe.com/roma`.
- Cualquier otra ciudad abre el menú normal.
- Los paisajes están en `viaje.js`: Tokio en `PAIS`, los demás en `VI`. Los edificios están en `IC` y lo que pasa por el agua en `MV`.
- Los datos del pase (vuelo, puerta y hora) están en `viaje.js`, en `PASE`, y para el pase de adentro del menú en `index.html`, en `paseVuelo` y `pasePuerta`.
- El paisaje del final del menú es `viaje/pie-CIUDAD.svg`.
- El pase "Descubre tu bebida especial" muestra la bebida al tocarlo. Al tocarlo, una tarjeta con el producto toma su lugar, y "Descubrir otra bebida" abre las preguntas.
- El pase "Haz check in" manda a la reseña de Google Maps de Coyoacán o Narvarte. Para otra sucursal, copia un botón en `index.html` y cambia su `placeid`.
- La bebida o antojo de cada ciudad está en `index.html`, en `VJ`. Una ciudad sin producto lleva solo su nombre, por ejemplo `japon:['Seúl']`: sale su animación y el pase abre las preguntas.
- La clave interna `japon` es Seúl. Tokio es `tokio`.

En Shopify (Contenido, Menús, Redirecciones de URL) cada pase impreso tiene su redirección, por ejemplo `/tokio` hacia `https://edroakh.github.io/akymbocafe/?ciudad=tokio`. Si algún día el menú cambia de casa, solo se cambia ahí el destino. Lo impreso no se toca.

## Importante

No borres las redirecciones de Shopify ni cambies el nombre del repositorio: de eso dependen los pases impresos.
