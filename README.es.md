# Botón de gel · Gel Button

[English](README.md) · [简体中文](README.zh-CN.md) · [日本語](README.ja.md) · **Español** · [한국어](README.ko.md)

Un botón web con textura de gel esmerilado: en reposo parece vidrio esmerilado normal, al pulsar el punto de contacto se ilumina **por dentro** (la luz no se escapa), al arrastrar más allá del contorno se estira como gel y al soltar vuelve con un resorte amortiguado. **Sin efectos de lente ni refracción**: es gel, no óptica de vidrio. La página de demostración admite English / 中文 (selector en la esquina superior derecha).

<p align="center">
  <img src="assets/hero.png" width="300" alt="Botón de gel">
</p>

<table align="center">
  <tr>
    <td align="center"><img src="assets/gel-press.gif" width="180" alt="Pulsar"></td>
    <td align="center"><img src="assets/gel-drag.gif" width="180" alt="Arrastrar"></td>
    <td align="center"><img src="assets/gel-release.gif" width="180" alt="Soltar"></td>
  </tr>
  <tr>
    <td align="center"><sub>Pulsar — el punto de contacto brilla desde dentro</sub></td>
    <td align="center"><sub>Arrastrar — solo se estira al salir del contorno</sub></td>
    <td align="center"><sub>Soltar — retorno viscoso tipo resorte</sub></td>
  </tr>
</table>

Inspirado en los botones de gel del lenguaje de diseño de vidrio líquido moderno. Esta es una implementación original e independiente, sin afiliación ni respaldo de Apple.

## Características

- Cero dependencias, sin framework, sin paso de compilación: dos archivos y listo
- Cualquier forma: círculo / cuadrado / cápsula / tarjeta; la geometría la define por completo el elemento anfitrión y el borde sigue el radio de las esquinas
- Borde en blanco y negro: brillo blanco en el borde superior, reflejo blanco más un segmento oscuro en el inferior y una fina línea oscura de cierre por fuera; los segmentos superior e inferior son simétricos
- Dos acabados: «niebla» por defecto (poco desenfoque, casi transparente, para contenedores que ya son esmerilados) y `gel-thick` «vidrio grueso» (desenfoque intenso que absorbe luz, para botones sueltos sobre fondos recargados)
- Arrastre con zona muerta: el dedo solo oscila ligeramente dentro del contorno; el estiramiento se asigna únicamente a la distancia recorrida fuera de él
- Resorte con amortiguación casi crítica al soltar: tacto viscoso de gel; el tacto y el arrastre con ratón se comportan igual
- Modo de montaje sin piel (`skin: false`): solo superpone el borde y la deformación, dejando intacto el aspecto del anfitrión; ideal para integrar en UI ya existente
- Icono, texto y todos los parámetros se pueden cambiar en tiempo de ejecución; se duerme solo en reposo (sin gastar fotogramas); respeta la preferencia del sistema de movimiento reducido
- Se adapta a temas claros mediante la variable `--gel-tint`

## Inicio rápido

```html
<link rel="stylesheet" href="gel-button.css">
<script src="gel-button.js"></script>

<!-- Añade data-gel para montarlo automáticamente -->
<button style="width:72px;height:72px;border-radius:50%;border:none;color:#fff"
        data-gel>
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none"
       stroke="currentColor" stroke-width="1.9" stroke-linecap="round">
    <path d="M12 5v14M5 12h14"/>
  </svg>
</button>
```

O montarlo desde script (con opciones):

```js
var btn = GelButton.attach(el, {
  maxStretch: 22,    // longitud de referencia: píxeles fuera del contorno para el estiramiento máximo
  pressBoost: 0.05,  // ampliación al pulsar (0.05 = 5% más grande)
  stretchMax: 0.25,  // proporción máxima de estiramiento
  pullRate:   0.55,  // factor de mapeo de la distancia fuera del contorno
  deadScale:  0.85,  // factor del radio de zona muerta (dentro del 85% del radio del lado corto solo oscila)
  draggable:  true,  // false = modo fijo: solo brillo al pulsar y retorno de resorte
  springOmega: 13,   // frecuencia del resorte (más alto = vuelve más rápido)
  springZeta:  0.82, // ratio de amortiguación (más alto = más viscoso, menos rebote)
  skin:       true   // false = montaje sin piel: solo borde y deformación, sin tocar el aspecto del anfitrión
});
```

## Dos acabados y profundidad del blanco

El acabado por defecto es «niebla»: deja solo una película muy tenue por la que se ve el fondo, adecuada para contenedores ya esmerilados (barras superiores, tarjetas).
Cuando el botón va suelto sobre un fondo recargado y necesita presencia, añade la clase `gel-thick` para cambiar al «vidrio grueso» que absorbe luz (en la demo, los botones circulares y cuadrados son vidrio grueso; la cápsula y la tarjeta son niebla por defecto).

**La profundidad de los elementos blancos es ajustable**: la opacidad blanca del brillo del borde, la sombra interior, la capa de volumen y el destello al pulsar se escalan con la variable `--gel-white`; cada brillo de fondo pide un brillo de botón distinto. Bájala en fondos claros y súbela en fondos oscuros:

```css
/* Ajuste global */
.gel-surface { --gel-white: 0.85; }   /* borde blanco un 15% menos brillante */

/* Ajustar un solo botón */
<button class="gel-thick" style="--gel-white: 1.3" data-gel>...</button>
```

Con `0` solo queda el segmento oscuro del borde, sin brillo blanco; `1` es el valor estándar y por encima de `1` se ve más brillante y más «de vidrio». La página de demo tiene un control deslizante en vivo al final.

En temas claros la película blanca desaparece sobre fondo blanco, así que el componente usa la variable `--gel-tint` para cambiar el color de la película, con una regla de adaptación a tema claro incluida. Si tu lógica claro/oscuro difiere de la del anfitrión, sobrescríbela:

```css
/* Ejemplo: añadir una película oscura visible en temas oscuros */
html[data-theme="dark"] .gel-surface {
  --gel-tint: rgba(255, 255, 255, 0.06);
}
```

## Cambiar icono / texto / opciones en tiempo de ejecución

```js
btn.setIcon('<svg ...>...</svg>'); // cualquier SVG en línea como cadena
btn.setLabel('Continuar');         // cambiar el texto
btn.setOption('stretchMax', 0.4);  // cambiar cualquier opción en tiempo de ejecución
btn.destroy();                     // desmontar; el anfitrión vuelve a su estado original
```

El tamaño, color y grosor del texto los pone el CSS del propio elemento anfitrión (`font-size`, `color`, etc.); el componente no gestiona la tipografía.

## Montaje por atributos

| Atributo | Descripción |
|---|---|
| `data-gel` | Activa el efecto gel |
| `data-gel-fixed` | Modo fijo: sin deformación al arrastrar |
| `data-gel-skin="off"` | Montaje sin piel: solo borde y deformación, sin tocar el aspecto del anfitrión |
| `data-gel-stretch="22"` | Longitud de referencia del estiramiento |
| `data-gel-boost="0.05"` | Ampliación al pulsar |
| `data-gel-stretch-max="0.25"` | Proporción máxima de estiramiento |

## Eventos

```js
el.addEventListener('gel:tap', handler);         // toque
el.addEventListener('gel:pressstart', handler);  // pulsación
el.addEventListener('gel:pressend', handler);    // liberación
```

Los eventos burbujean, así que puedes escucharlos directamente en el elemento anfitrión.

## Notas

- El motor añade `overflow: hidden` al anfitrión automáticamente (requisito para que el brillo interior no se escape). Para elementos que necesiten capas desplegables, monta el efecto en un contenedor exterior.
- Un `background` propio del anfitrión tapa el color base absorbente del gel.
- Requiere `backdrop-filter`: Chrome / Edge 76+, Safari 9+ (con prefijo), Firefox 103+. Los navegadores no compatibles degradan a un color de fondo translúcido.

## Compatibilidad

Chrome 76+ · Edge 76+ · Safari 9+ · Firefox 103+ · Android WebView (la versión de Chromium depende del sistema)

## Historial de cambios

- 1.1.2: corregido que el contenido previo del anfitrión no se absorbiera en la primera llamada a `setLabel` / `setIcon` (el contenido viejo y el nuevo quedaban uno al lado del otro y desalineaban el texto); la demo incorpora un selector inglés / chino (inglés por defecto, en la esquina superior derecha).
- 1.1.1: añadida la variable `--gel-white`: la profundidad blanca del brillo del borde, la sombra interior, la capa de volumen y el destello al pulsar ahora se ajusta en conjunto, para que el botón combine con fondos de distinto brillo; la demo incorpora un panel de ajuste en vivo al final (arrastra un deslizador para previsualizar, incluido el cambio de acabado), sin tocar código.
- 1.1.0: añadido el montaje sin piel (`skin:false` / `data-gel-skin="off"`, solo borde y deformación); añadidos los acabados niebla / vidrio grueso (`gel-thick`) y la variable de película temática `--gel-tint`; borde ahora simétrico arriba y abajo; corregido que el estiramiento se cortara al salir el ratón del elemento (escuchas de respaldo en window durante la pulsación); velocidad y viscosidad del resorte expuestas como opciones (`springOmega` / `springZeta`).
- 1.0.0: primera versión pública.

## Licencia

[MIT](LICENSE)
