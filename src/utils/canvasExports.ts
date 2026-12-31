import { StoryConfig } from '../types';

function drawRoundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
): number {
  const words = text.split(' ');
  let line = '';
  let currentY = y;
  for (let n = 0; n < words.length; n += 1) {
    const testLine = line + words[n] + ' ';
    if (ctx.measureText(testLine).width > maxWidth && n > 0) {
      ctx.fillText(line.trim(), x, currentY);
      line = words[n] + ' ';
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line.trim()) {
    ctx.fillText(line.trim(), x, currentY);
  }
  return currentY + lineHeight;
}

function triggerDownload(canvas: HTMLCanvasElement, filename: string) {
  const link = document.createElement('a');
  link.download = filename;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

export function downloadWrappedPoster(story: StoryConfig, daysTogether: number) {
  const w = 1080;
  const h = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Background midnight-purple velvet gradient
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#120820');
  bg.addColorStop(0.5, '#2b1342');
  bg.addColorStop(1, '#180a29');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Soft rose-pink & champagne-gold aura
  const glow = ctx.createRadialGradient(w * 0.5, h * 0.25, 40, w * 0.5, h * 0.25, 620);
  glow.addColorStop(0, 'rgba(240, 122, 168, 0.32)');
  glow.addColorStop(0.55, 'rgba(242, 207, 145, 0.14)');
  glow.addColorStop(1, 'transparent');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  // Ornate border
  ctx.strokeStyle = 'rgba(230, 195, 141, 0.45)';
  ctx.lineWidth = 2;
  drawRoundRect(ctx, 56, 56, w - 112, h - 112, 36);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(230, 195, 141, 0.18)';
  ctx.lineWidth = 1;
  drawRoundRect(ctx, 74, 74, w - 148, h - 148, 28);
  ctx.stroke();

  // Header
  ctx.textAlign = 'center';
  ctx.fillStyle = '#e6c38d';
  ctx.font = '500 24px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`OUR ${story.meta.yearReviewed} WRAPPED`, w / 2, 165);

  ctx.fillStyle = '#f8f0e4';
  ctx.font = 'italic 600 84px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(story.meta.siteTitle, w / 2, 265);

  ctx.fillStyle = '#d8929b';
  ctx.font = '400 32px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(`${story.meta.yourName}  &  ${story.meta.partnerName}`, w / 2, 326);

  // Hero stat pill
  ctx.fillStyle = 'rgba(230, 195, 141, 0.09)';
  ctx.strokeStyle = 'rgba(230, 195, 141, 0.35)';
  drawRoundRect(ctx, 180, 385, w - 360, 165, 28);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#f2d9ad';
  ctx.font = '600 76px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(`${daysTogether.toLocaleString()} Days`, w / 2, 470);
  ctx.fillStyle = '#cbbab6';
  ctx.font = '400 24px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('OF CHOOSING EACH OTHER', w / 2, 515);

  // 4 mini stats grid
  const items = story.wrapped.stats.slice(0, 4);
  const startY = 610;
  const colW = 415;
  items.forEach((item, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = 110 + col * (colW + 30);
    const y = startY + row * 175;
    ctx.fillStyle = 'rgba(255, 245, 232, 0.03)';
    ctx.strokeStyle = 'rgba(230, 195, 141, 0.2)';
    drawRoundRect(ctx, x, y, colW, 145, 22);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#e6c38d';
    ctx.font = '600 54px "Cormorant Garamond", Georgia, serif';
    ctx.fillText(`${item.value}${item.suffix || ''}`, x + colW / 2, y + 72);

    ctx.fillStyle = '#e9dfd5';
    ctx.font = '500 22px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(item.label, x + colW / 2, y + 114);
  });

  // Closing quote
  ctx.fillStyle = '#f5eee6';
  ctx.font = 'italic 400 36px "Cormorant Garamond", Georgia, serif';
  wrapText(ctx, `“${story.wrapped.closingQuote}”`, w / 2, 1025, 780, 48);

  // Footer
  ctx.fillStyle = '#a97c50';
  ctx.font = '500 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`${story.meta.heroTagline.toUpperCase()}  ·  ${story.meta.monogram}`, w / 2, 1230);

  triggerDownload(canvas, `365-days-of-us-wrapped-${story.meta.yearReviewed}.png`);
}

export function downloadDateTicket(story: StoryConfig) {
  const w = 1200;
  const h = 620;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Blush-ivory parchment background
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#fdf5f8');
  bg.addColorStop(1, '#f0dbe4');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Outer velvet frame
  ctx.strokeStyle = '#a97c50';
  ctx.lineWidth = 4;
  drawRoundRect(ctx, 28, 28, w - 56, h - 56, 26);
  ctx.stroke();

  ctx.setLineDash([10, 10]);
  ctx.beginPath();
  ctx.moveTo(860, 56);
  ctx.lineTo(860, h - 56);
  ctx.strokeStyle = 'rgba(104, 83, 85, 0.45)';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.setLineDash([]);

  // Left main body
  ctx.textAlign = 'left';
  ctx.fillStyle = '#8b5e3c';
  ctx.font = '600 20px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('ADMIT TWO  ·  FOREVER PASS', 80, 112);

  ctx.fillStyle = '#2a1d1f';
  ctx.font = 'italic 600 62px "Cormorant Garamond", Georgia, serif';
  wrapText(ctx, story.finalQuestion.ticket.eventTitle, 80, 195, 720, 68);

  const infoY = 335;
  ctx.fillStyle = '#685355';
  ctx.font = '600 17px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('DATE', 80, infoY);
  ctx.fillText('TIME', 430, infoY);
  ctx.fillStyle = '#2a1d1f';
  ctx.font = '500 28px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(story.finalQuestion.ticket.dateText, 80, infoY + 38);
  ctx.fillText(story.finalQuestion.ticket.timeText, 430, infoY + 38);

  ctx.fillStyle = '#685355';
  ctx.font = '600 17px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('LOCATION', 80, infoY + 98);
  ctx.fillStyle = '#2a1d1f';
  ctx.font = '500 28px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(story.finalQuestion.ticket.locationText, 80, infoY + 136);

  ctx.fillStyle = '#8b5e3c';
  ctx.font = 'italic 400 22px "Cormorant Garamond", Georgia, serif';
  wrapText(ctx, story.finalQuestion.ticket.note, 80, 530, 720, 30);

  // Right stub
  ctx.textAlign = 'center';
  ctx.fillStyle = '#8b5e3c';
  ctx.font = '600 20px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('RESERVED FOR', 1015, 190);

  ctx.fillStyle = '#2a1d1f';
  ctx.font = 'italic 600 42px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(story.meta.partnerName, 1015, 250);
  ctx.fillStyle = '#a97c50';
  ctx.font = '500 26px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(`& ${story.meta.yourName}`, 1015, 294);

  ctx.fillStyle = '#685355';
  ctx.font = '700 20px "Courier Prime", monospace';
  ctx.fillText(story.finalQuestion.ticket.code, 1015, 430);

  ctx.fillStyle = '#8b5e3c';
  ctx.font = '500 18px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`${story.meta.nextYear} · IST`, 1015, 472);

  triggerDownload(canvas, `our-${story.meta.nextYear}-date-ticket.png`);
}
