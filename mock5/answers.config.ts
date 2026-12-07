import base from './playwright.config';
import { defineConfig } from '@playwright/test';

// 模範解答を動かす設定（npm run mock5:answers）。Windows でも環境変数なしで動くよう別ファイルにしている
export default defineConfig({ ...base, testDir: './answers/tests' });
