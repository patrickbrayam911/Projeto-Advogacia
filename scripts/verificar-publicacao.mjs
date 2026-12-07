// Antes de publicar para um escritório real, rode `npm run verificar:publicacao`.
// Ele falha enquanto sobrarem campos de modelo: textos entre colchetes, o número de WhatsApp de exemplo,
// o telefone e o domínio fictícios. Não roda no CI, porque o modelo demonstrativo tem esses campos de propósito.
import { readFileSync } from 'node:fs';

const pages = ['index.html', 'privacidade.html'];
const checks = [
  { label: 'campo entre colchetes', pattern: /\[[^\]\n<>]{2,}\]/g },
  { label: 'número de WhatsApp de exemplo', pattern: /5500000000000/g },
  { label: 'telefone de exemplo', pattern: /\+550000000000/g },
  { label: 'domínio de exemplo', pattern: /seudominio\.com\.br/g },
  {
    label: 'og:image relativa (precisa de URL absoluta)',
    pattern: /property="og:image"\s+content="\//g,
  },
];

let problems = 0;
for (const page of pages) {
  const lines = readFileSync(new URL(`../${page}`, import.meta.url), 'utf8').split('\n');
  lines.forEach((line, index) => {
    for (const { label, pattern } of checks) {
      for (const match of line.matchAll(pattern)) {
        problems += 1;
        console.log(`${page}:${index + 1}  ${label}: ${match[0].trim().slice(0, 80)}`);
      }
    }
  });
}

if (problems) {
  console.log(`\n${problems} campo(s) de modelo ainda presentes. Preencha antes de publicar.`);
  process.exit(1);
}
console.log(
  'Nenhum campo de modelo encontrado. Lembre de revisar o aviso de "Layout demonstrativo" no rodapé.',
);
