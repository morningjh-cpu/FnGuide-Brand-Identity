// QuantiWise 첫 화면 히어로 뒤 메시 그라디언트 (@paper-design/shaders, React 예시 MeshGradient 와 같은 값)
// 다시 만들기: npm run build:shader
import { ShaderMount, meshGradientFragmentShader, getShaderColorFromString, ShaderFitOptions } from '@paper-design/shaders';

const COLORS = ['hsl(216, 90%, 27%)', 'hsl(243, 68%, 36%)', 'hsl(205, 91%, 64%)', 'hsl(211, 61%, 57%)'];

function mount(el) {
  const speed = parseFloat(el.dataset.speed) || 1;  // data-speed 로 빠르기(기본 1)
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  new ShaderMount(el, meshGradientFragmentShader, {
    u_colors: COLORS.map(getShaderColorFromString),
    u_colorsCount: COLORS.length,
    u_distortion: 0.8, u_swirl: 0.1, u_grainMixer: 0, u_grainOverlay: 0,
    u_fit: ShaderFitOptions.none, u_scale: 1, u_rotation: 0, u_offsetX: 0, u_offsetY: 0,
    u_originX: 0.5, u_originY: 0.5, u_worldWidth: 0, u_worldHeight: 0,
  }, undefined, reduce ? 0 : speed);  // 움직임 줄이기 설정이면 멈춘 그림
}

document.querySelectorAll('[data-hero-shader]').forEach((el) => {
  try { mount(el); } catch (e) { /* WebGL 안 되면 뒤의 단색 바탕 그대로 */ }
});
