// README.md of a set.

const list = (lines) => lines.map((line) => `- ${line}`).join('\n');

const templates = {
  en: ({ name, count, host, sectors, folder, reasons, questions }) => `# ${name} icons

${count} icons. Site: ${host}, sector: ${sectors}.

For AI tools: search first with \`node bin/terzicon.js search "<what>"\`, then
\`node bin/terzicon.js get <name>\`. Do not redraw icons or take them from another set.

\`\`\`jsx
import { Search, Account } from 'terzicon-${name}'; // icons that stand alone
import { Search as TextSearch } from 'terzicon-${name}/text'; // next to text: weight={font-weight of the text}
\`\`\`

Install it with \`npm i ./${folder}\`. For plain HTML use \`sprite.svg\` and \`terzicon.css\`.

This folder is generated. Commit it, so that a clean checkout can install it.

## License

MIT, see [LICENSE](LICENSE). You do not have to show a credit next to the icons. Keep the license file when
you pass these files on.

## Where the settings came from

${list(reasons)}
${questions.length ? `\n## Questions for you\n\n${list(questions)}\n` : ''}
To change them, add \`--ink\`, \`--accent\`, \`--corner\` or \`--weight\` to the command, or write them
into \`override\` in \`brand.json\` (for example \`{ "corner": 2, "accent": "#E31C79" }\`) and run the
command again.
`,
  tr: ({ name, count, host, sectors, folder, reasons, questions }) => `# ${name} ikonları

${count} ikon. Site: ${host}, sektör: ${sectors}.

Yapay zekâ araçları için: önce \`node bin/terzicon.js ara "<ne>"\`, sonra
\`node bin/terzicon.js al <ad>\`. İkonu yeniden çizme, başka setten alma.

\`\`\`jsx
import { Search, Account } from 'terzicon-${name}'; // tek başına duran ikon
import { Search as TextSearch } from 'terzicon-${name}/text'; // yazının yanında: weight={yazının font-weight değeri}
\`\`\`

\`npm i ./${folder}\` ile kurulur. Düz HTML için \`sprite.svg\` ve \`terzicon.css\` kullanılır.

Bu klasör üretilir. Depona ekle ki temiz bir kopyada da kurulabilsin.

## Lisans

MIT, bkz. [LICENSE](LICENSE). İkonların yanında ad göstermen gerekmez. Bu dosyaları başkasına
verirken lisans dosyasını da ver.

## Ayarlar nereden geldi

${list(reasons)}
${questions.length ? `\n## Sana sorular\n\n${list(questions)}\n` : ''}
Değiştirmek için komuta \`--murekkep\`, \`--vurgu\`, \`--kose\` ya da \`--kalinlik\` ekle ya da
\`brand.json\` içindeki \`override\` alanına yaz (örnek \`{ "corner": 2, "accent": "#E31C79" }\`) ve
komutu yeniden çalıştır.
`,
};

export const readmeFor = (language, details) => templates[language](details);
