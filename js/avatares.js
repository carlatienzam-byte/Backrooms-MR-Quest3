/* ════════════════════════════════════════════════════════════════════
   AVATARES · configuración (se puede editar sin tocar nada más)
   ────────────────────────────────────────────────────────────────────
   Cada línea es un botón de la pantalla ENTRAR y un cuerpo para el
   multiusuario. Para usar un GLB propio:
     archivo    → ruta del .glb (con esqueleto); null = cuerpo provisional
     altura     → metros (el modelo se escala solo a esta altura)
     giro       → grados, si el modelo no mira hacia delante
     animQuieto / animAndar → nombre (o parte del nombre) de las animaciones
   Se pueden añadir más líneas: aparecen más botones.
   ════════════════════════════════════════════════════════════════════ */
window.AVATARES = {
  chico:  { etiqueta: 'Chico',  archivo: 'models/avatar_chico.glb', altura: 1.75, giro: 180, animQuieto: 'idle', animAndar: 'Walking' },
  chica:  { etiqueta: 'Chica',  archivo: 'models/avatar_chica.glb', altura: 1.66, giro: 180, animQuieto: 'idle', animAndar: 'Walking' },
  neutro: { etiqueta: 'Neutro', archivo: null, altura: 1.72, giro: 0, animQuieto: 'idle', animAndar: 'walk' },
  profe:  { etiqueta: 'Profe',  archivo: 'models/avatar_profe.glb', altura: 1.70, giro: 180, animQuieto: 'idle', animAndar: 'Walking_Woman' }
};
// Si un GLB no trae animación de quieto, se usa la de andar congelada.
