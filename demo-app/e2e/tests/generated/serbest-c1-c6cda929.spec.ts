// AI-generated — AI Testing Probe (CasesToCode). Elle düzenlemeyin; değişiklik case'in yeniden
// onayı ve yeniden üretimle yapılır.
// Case: SERBEST-C1 (c6cda929-b67c-5b9f-8af0-1794fb3aebcb) · Story: - · Jira Test: -
// Onaylı case hash: 5e9dd53092d06f32ecb2f1cdbe5c075d054e26c9949634f3b487dbeef76597ed
// Eşleme: verify_and_map · mod: live · bundle: 36f27ec437518f8b8129e2a009d558b8e7fbba8985efe84473c61df9cb736df3
// Eşleme hash: c2346443cf2a133b116cadfda0016035854261e82ac3130e297dd6de3ecd1cf5 · şablon: 27d7a7d397b6f70fe448639790e56991ed28ed83a025acad14ba76ad00a7f55d
import { test } from "../fixtures";

test.use({ dealerUsername: "bayi1" });

test.describe("Serbest metin · C1", () => {
  test("Geçerli bayi1 bilgileriyle giriş yapılınca ürün kataloğu açılır @tp-uretilen", { tag: ["@tp-case-c6cda929-b67c-5b9f-8af0-1794fb3aebcb"] }, async ({ catalogPage, loginPage }) => {
    // S1 — Bayi giriş sayfasını açar
    await loginPage.goto();
    // S2 — Kullanıcı adını girer
    await loginPage.login("bayi1", process.env.TP_TESTVERI_KOSU_BAYI1);
    // S3 — Parolayı girer
    await loginPage.login("bayi1", process.env.TP_TESTVERI_KOSU_BAYI1);
    // S4 — "Giriş yap" butonuna basar
    await loginPage.login("bayi1", process.env.TP_TESTVERI_KOSU_BAYI1);
    // Beklenen sonuç (değerler onaylı case metninden)
    await catalogPage.expectOpened();
  });
});
