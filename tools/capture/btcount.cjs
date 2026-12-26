const fs = require('fs');
const file = process.argv[2];
const src = fs.readFileSync(file, 'utf8');
let line = 1, state = 'code', i = 0;
// simple JS lexer tracking quotes, template literals, comments, regex-lite
let stack = [];
while (i < src.length) {
  const c = src[i], n = src[i + 1];
  if (c === '\n') { line++; i++; continue; }
  if (state === 'line') { if (c === '\n') state = 'code'; i++; continue; }
  if (state === 'block') { if (c === '*' && n === '/') { state = 'code'; i += 2; continue; } i++; continue; }
  if (state === 'sq' || state === 'dq') {
    if (c === '\\') { i += 2; continue; }
    if ((state === 'sq' && c === "'") || (state === 'dq' && c === '"')) state = 'code';
    i++; continue;
  }
  if (state === 'tpl') {
    if (c === '\\') { i += 2; continue; }
    if (c === '`') { state = 'code'; stack.pop(); i++; continue; }
    if (c === '$' && n === '{') { stack.push('tpl'); state = 'code'; i += 2; continue; }
    if (c === '\n') line++;
    i++; continue;
  }
  // code
  if (c === '/' && n === '/') { state = 'line'; i += 2; continue; }
  if (c === '/' && n === '*') { state = 'block'; i += 2; continue; }
  if (c === "'") { state = 'sq'; i++; continue; }
  if (c === '"') { state = 'dq'; i++; continue; }
  if (c === '`') { state = 'tpl'; stack.push('tpl'); i++; continue; }
  if (c === '}' && stack.length && stack[stack.length - 1] === 'tpl') { stack.pop(); state = 'tpl'; i++; continue; }
  if (c === '{') stack.push('{');
  if (c === '}') stack.pop();
  i++;
}
console.log('end state', state, 'stack', stack.length, 'line', line);
