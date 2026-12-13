// ═══════════════════════════════════════════════════════════════════
//  HOLOGRAMA CON LA MANO (se carga solo cuando tocas el botón)
//  La cámara se usa SOLO en tu equipo: la imagen nunca sale del navegador,
//  no se graba y no se envía a ningún lado. Todo (librería y modelo)
//  está dentro de esta misma página, en /lib/.
// ═══════════════════════════════════════════════════════════════════
const LIB = '/lib/mediapipe-0.10.21';
const MODELO = '/lib/modelos/hand_landmarker.task';

// ── Reconocer el gesto con los 21 puntos de la mano ─────────────────
const d = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
export function clasificar(lm) {
  if (!lm || lm.length < 21) return 'nada';
  const w = lm[0], tam = d(w, lm[9]) || 1e-6;
  const estirado = (tip, pip) => d(w, lm[tip]) > d(w, lm[pip]) * 1.12;
  const doblado = (tip, pip) => d(w, lm[tip]) < d(w, lm[pip]) * 1.02;
  const dedos = [[8, 6], [12, 10], [16, 14], [20, 18]];
  const est = dedos.map(([t, p]) => estirado(t, p)), dob = dedos.map(([t, p]) => doblado(t, p));
  const pulgarAfuera = d(lm[4], lm[5]) / tam > 0.55 && d(w, lm[4]) > d(w, lm[3]);
  if (dob.every(Boolean)) {
    // pulgar arriba: punta del pulgar por encima de sus articulaciones y de los nudillos
    const arriba = lm[4].y < lm[3].y && lm[3].y < lm[2].y && lm[4].y < Math.min(lm[5].y, lm[9].y) - tam * 0.25;
    return pulgarAfuera && arriba ? 'pulgar' : 'puno';
  }
  if (dob[1] && dob[2] && dob[3] && !dob[0]) return 'pinza';
  if (est.every(Boolean)) return 'abierta';
  return 'otro';
}
export const aperturaPinza = (lm) => d(lm[4], lm[8]) / (d(lm[0], lm[9]) || 1e-6);

// ── Estado ──────────────────────────────────────────────────────────
let C = null, V = null, mano = null, stream = null, video = null, lienzo = null, lx = null;
let raf = 0, ultimoT = -1, cuadro = 0, encendida = false;
let estable = 'nada', candidato = 'nada', cuenta = 0, sinMano = 0;
let hist = [], cdCambio = 0, cdPedir = 0, pulgarN = 0, zoomBase = null;
const suave = { x: .5, y: .5 };

async function cargarModelo(lite) {
  if (mano) return mano;
  if (!V) V = await import(`${LIB}/vision_bundle.mjs`);
  const fs = await V.FilesetResolver.forVisionTasks(LIB);
  const opciones = (delegate) => ({ baseOptions: { modelAssetPath: MODELO, delegate }, runningMode: 'VIDEO', numHands: 1, minHandDetectionConfidence: 0.6, minHandPresenceConfidence: 0.5, minTrackingConfidence: 0.5 });
  try { mano = await V.HandLandmarker.createFromOptions(fs, opciones(lite ? 'CPU' : 'GPU')); }
  catch { mano = await V.HandLandmarker.createFromOptions(fs, opciones('CPU')); }
  return mano;
}

export async function encender(ctrl) {
  C = ctrl;
  if (encendida) return;
  if (!navigator.mediaDevices?.getUserMedia || !window.isSecureContext) {
    C.estado('Tu navegador no permite usar la cámara aquí. Gira la rosa con el dedo o el mouse.'); return;
  }
  const lite = C.lite();
  video = document.getElementById('holo-video'); lienzo = document.getElementById('holo-mano'); lx = lienzo.getContext('2d');
  C.estado('Pidiendo permiso para la cámara…');
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: 'user', width: { ideal: lite ? 320 : 640 }, height: { ideal: lite ? 240 : 480 }, frameRate: { ideal: lite ? 15 : 30 } } });
  } catch (e) {
    const sinPermiso = e && (e.name === 'NotAllowedError' || e.name === 'SecurityError');
    C.estado(sinPermiso ? 'No diste permiso a la cámara. No pasa nada: gira la rosa con el dedo o el mouse.' : 'No encontramos una cámara. Gira la rosa con el dedo o el mouse.');
    return;
  }
  encendida = true;
  window.HOLO = { apagar };
  addEventListener('pagehide', cerrarTodo, { once: true });
  video.srcObject = stream;
  try { await video.play(); } catch { /* algunos celulares necesitan otro toque */ }
  C.camara(true);
  C.estado('Preparando la detección de tu mano…');
  try { await cargarModelo(lite); } catch {
    apagar('error'); C.estado('No se pudo preparar la detección. Gira la rosa con el dedo o el mouse.'); return;
  }
  if (!encendida) return; // la apagaron mientras cargaba
  lienzo.width = video.videoWidth || 320; lienzo.height = video.videoHeight || 240;
  C.estado('¡Listo! Muestra tu mano abierta frente a la cámara.');
  C.gesto('🖐 Muestra tu mano');
  bucle();
}

function bucle() {
  if (!encendida) return;
  raf = requestAnimationFrame(bucle);
  if (video.readyState < 2 || video.currentTime === ultimoT) return;
  ultimoT = video.currentTime;
  if (C.lite() && (cuadro++ % 2)) return; // celulares sencillos: uno sí, uno no
  let r;
  try { r = mano.detectForVideo(video, performance.now()); } catch { return; }
  const lm = r?.landmarks?.[0];
  dibujar(lm);
  if (!lm) { if (++sinMano === 45) C.gesto('🖐 Muestra tu mano'); candidato = estable = 'nada'; hist = []; return; }
  sinMano = 0;
  aplicar(lm);
}

function aplicar(lm) {
  const g = clasificar(lm), ahora = performance.now();
  // el gesto debe repetirse unos cuadros para no saltar
  if (g === candidato) cuenta++; else { candidato = g; cuenta = 1; }
  if (cuenta >= 3 && estable !== g) {
    const antes = estable; estable = g;
    if (antes === 'puno') C.congelar(false);
    if (g === 'puno') { C.congelar(true); C.gesto('✊ Rosa congelada'); }
    if (g === 'pinza') { zoomBase = { a: aperturaPinza(lm), z: C.zoomActual() }; C.gesto('🤏 Acercar o alejar'); }
    if (g === 'abierta' && antes !== 'nada') C.gesto('🖐 Gira la rosa');
    if (g !== 'pulgar') pulgarN = 0;
  }
  // centro de la palma (la imagen de la cámara frontal va como espejo)
  const cx = 1 - (lm[0].x + lm[5].x + lm[9].x + lm[13].x + lm[17].x) / 5, cy = (lm[0].y + lm[5].y + lm[9].y + lm[13].y + lm[17].y) / 5;
  suave.x += (cx - suave.x) * .5; suave.y += (cy - suave.y) * .5;
  if (estable === 'abierta') {
    C.girar(Math.max(-35, Math.min(35, (suave.y - .5) * 70)), Math.max(-75, Math.min(75, (suave.x - .5) * 160)));
    // deslizar rápido a un lado = otra variedad
    hist.push([ahora, cx]); while (hist.length && ahora - hist[0][0] > 320) hist.shift();
    if (hist.length > 3 && ahora > cdCambio) {
      const dx = cx - hist[0][1];
      if (Math.abs(dx) > 0.3) { C.cambiar(dx > 0 ? 1 : -1); C.gesto(dx > 0 ? '👉 Siguiente rosa' : '👈 Rosa anterior'); cdCambio = ahora + 1000; hist = []; }
    }
  } else hist = [];
  if (estable === 'pinza' && zoomBase) C.zoom(zoomBase.z * (0.4 + 0.6 * aperturaPinza(lm) / Math.max(.15, zoomBase.a)));
  if (estable === 'pulgar' && ++pulgarN === 6 && ahora > cdPedir) { C.pedir(); C.gesto('👍 ¡Pídela por WhatsApp!'); cdPedir = ahora + 3000; }
}

const UNIONES = [[0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [5, 6], [6, 7], [7, 8], [5, 9], [9, 10], [10, 11], [11, 12], [9, 13], [13, 14], [14, 15], [15, 16], [13, 17], [17, 18], [18, 19], [19, 20], [0, 17]];
function dibujar(lm) {
  const W = lienzo.width, H = lienzo.height;
  lx.clearRect(0, 0, W, H);
  if (!lm) return;
  lx.strokeStyle = '#22e3ff'; lx.lineWidth = Math.max(2, W / 160); lx.beginPath();
  for (const [a, b] of UNIONES) { lx.moveTo(lm[a].x * W, lm[a].y * H); lx.lineTo(lm[b].x * W, lm[b].y * H); }
  lx.stroke(); lx.fillStyle = '#ff3d9a';
  for (const p of lm) { lx.beginPath(); lx.arc(p.x * W, p.y * H, Math.max(2.5, W / 110), 0, 6.283); lx.fill(); }
}

// Apagar: suelta la cámara por completo (la luz de la cámara se apaga)
export function apagar(motivo) {
  if (!encendida) return;
  encendida = false;
  cancelAnimationFrame(raf);
  stream?.getTracks().forEach((t) => t.stop()); stream = null;
  if (video) { video.pause(); video.srcObject = null; }
  if (lx) lx.clearRect(0, 0, lienzo.width, lienzo.height);
  estable = candidato = 'nada'; hist = [];
  C.camara(false);
  C.estado({ boton: 'Cámara apagada. Puedes girar la rosa con el dedo o el mouse.', fuera: 'La cámara se apagó sola porque saliste de la vitrina.', oculta: 'La cámara se apagó sola porque cambiaste de pestaña.', error: 'Cámara apagada.' }[motivo] || 'Cámara apagada.');
}
function cerrarTodo() { apagar('fuera'); try { mano?.close(); } catch { /* nada */ } mano = null; }
