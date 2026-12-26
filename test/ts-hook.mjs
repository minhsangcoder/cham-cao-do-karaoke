// Cho Node chạy thẳng file .ts của web: tự thêm đuôi .ts khi câu import không ghi đuôi. Dùng: node --import ./test/ts-hook.mjs <file>
import { registerHooks } from 'node:module';

registerHooks({
  resolve(spec, ctx, next) {
    try { return next(spec, ctx); }
    catch (e) { if (spec.startsWith('.') && !/\.(ts|m?js|json)$/.test(spec)) return next(spec + '.ts', ctx); throw e; }
  },
});
