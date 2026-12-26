// AI-generated — AI Testing Probe (CasesToCode). Elle düzenlemeyin; değişiklik case'in yeniden
// onayı ve yeniden üretimle yapılır.
// Case: TPD-134-C4 (9f67ad50-f58c-51d4-9c80-2ef2c1ce34d4) · Story: TPD-134 · Jira Test: -
// Onaylı case hash: a1f4a614ebd87bb0eccd1476249dc7bfcf84d15648b19806df73e4b5a2051789
// Eşleme: verify_and_map · mod: live · bundle: c590e930ac4a1a46fdf09ce2afffaee8da8493454320f754d6076363ceed9c53
// Eşleme hash: aaeac90405fdd3fa4625ffd0804285d06197559df39fc6a9a6e5d49d96e8f2f7 · şablon: 27d7a7d397b6f70fe448639790e56991ed28ed83a025acad14ba76ad00a7f55d
import { test } from "../fixtures";

test.describe("TPD-134 · C4", () => {
  test("Bilinmeyen kullanıcı adında aynı hata mesajı gösterilir, giriş yapılmaz @tp-uretilen", { tag: ["@tp-case-9f67ad50-f58c-51d4-9c80-2ef2c1ce34d4", "@TPD-134"] }, async ({ loginPage }) => {
    // S1 — Bayi giriş sayfasını açar
    await loginPage.goto();
    // S2 — Kullanıcı adı alanına kullanici_adi değerini girer
    await loginPage.login("bilinmeyenbayi", process.env.TP_TESTVERI_DEMO_PAROLA);
    // S3 — Parola alanına parola değerini girer
    await loginPage.login("bilinmeyenbayi", process.env.TP_TESTVERI_DEMO_PAROLA);
    // S4 — "Giriş yap" butonuna basar
    await loginPage.login("bilinmeyenbayi", process.env.TP_TESTVERI_DEMO_PAROLA);
    // Beklenen sonuç (değerler onaylı case metninden)
    await loginPage.expectLoginError("Kullanıcı adı veya parola hatalı");
    await loginPage.expectOnLoginPage();
  });
});
