// AI-generated — AI Testing Probe (CasesToCode). Elle düzenlemeyin; değişiklik case'in yeniden
// onayı ve yeniden üretimle yapılır.
// Case: TPD-134-C4 (9f67ad50-f58c-51d4-9c80-2ef2c1ce34d4) · Story: TPD-134 · Jira Test: -
// Onaylı case hash: a1f4a614ebd87bb0eccd1476249dc7bfcf84d15648b19806df73e4b5a2051789
// Eşleme: verify_and_map · mod: live · bundle: 36f27ec437518f8b8129e2a009d558b8e7fbba8985efe84473c61df9cb736df3
// Eşleme hash: 043fbe9e24bd7b0c3a32dc2d3153446fb83cd91f6273475fb8f5bf3dee320dfa · şablon: 27d7a7d397b6f70fe448639790e56991ed28ed83a025acad14ba76ad00a7f55d
import { test } from "../fixtures";

test.describe("TPD-134 · C4", () => {
  test("Bilinmeyen kullanıcı adında aynı hata mesajı gösterilir, giriş yapılmaz @tp-uretilen", { tag: ["@tp-case-9f67ad50-f58c-51d4-9c80-2ef2c1ce34d4", "@TPD-134"] }, async ({ loginPage }) => {
    // S1 — Bayi giriş sayfasını açar
    await loginPage.goto();
    // S2–S4 — Kullanıcı adı alanına kullanici_adi değerini girer; Parola alanına parola değerini girer; "Giriş yap" butonuna basar
    await loginPage.login("bilinmeyenbayi", process.env.TP_TESTVERI_DEMO_PAROLA);
    // Beklenen sonuç (değerler onaylı case metninden)
    await loginPage.expectLoginError("Kullanıcı adı veya parola hatalı");
    await loginPage.expectOnLoginPage();
  });
});
