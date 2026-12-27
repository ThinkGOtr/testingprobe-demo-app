// AI-generated — AI Testing Probe (CasesToCode). Elle düzenlemeyin; değişiklik case'in yeniden
// onayı ve yeniden üretimle yapılır.
// Case: TPD-134-C1 (cba1c68b-4f6b-51b0-8e3b-c0ca6807e106) · Story: TPD-134 · Jira Test: -
// Onaylı case hash: 1def1f409b3992c201ced7425bd049176ea508c9e32ae50b8f221937a783e0eb
// Eşleme: verify_and_map · mod: live · bundle: 36f27ec437518f8b8129e2a009d558b8e7fbba8985efe84473c61df9cb736df3
// Eşleme hash: 71fbe3b4d83bbaf90115383737bf48a222718406131026241331eb5b7fb9aeca · şablon: 27d7a7d397b6f70fe448639790e56991ed28ed83a025acad14ba76ad00a7f55d
import { test } from "../fixtures";

test.use({ dealerUsername: "bayi1" });

test.describe("TPD-134 · C1", () => {
  test("Geçerli bayi1 bilgileriyle giriş yapılınca ürün kataloğu açılır @tp-uretilen", { tag: ["@tp-case-cba1c68b-4f6b-51b0-8e3b-c0ca6807e106", "@TPD-134"] }, async ({ catalogPage, loginPage }) => {
    // S1 — Bayi giriş sayfasını açar
    await loginPage.goto();
    // S2–S4 — Kullanıcı adı alanına kullanici_adi değerini girer; Parola alanına parola değerini girer; "Giriş yap" butonuna basar
    await loginPage.login("bayi1", process.env.TP_TESTVERI_KOSU_BAYI1);
    // Beklenen sonuç (değerler onaylı case metninden)
    await catalogPage.expectOpened();
  });
});
