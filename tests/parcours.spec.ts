import { expect, test, type Page } from '@playwright/test';

const euro = (s: string) => new RegExp(s.replace(/ /g, '\\s'));

async function noHorizontalScroll(page: Page) {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(0);
}

test('accueil : promesse de la Maison et quatre familles, du Montagnol aux tables', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Le geste, avant tout/i);
  await expect(page.getByText('Livraison offerte dès 100 € d’achat').first()).toBeVisible();
  const familles = page.locator('section[aria-labelledby="familles"]');
  await expect(familles.getByText('Le Montagnol')).toBeVisible();
  await expect(familles.getByText(euro('47 €'))).toBeVisible();
  await expect(familles.getByText('Couteaux à système')).toBeVisible();
  await expect(familles.getByText('Couteaux de table')).toBeVisible();
  await expect(page.locator('section[aria-labelledby="confiance"]')).toHaveCount(0);
  await expect(page.locator('body')).not.toContainText('[À FOURNIR');
  await noHorizontalScroll(page);
});

test('configurateur → panier → commande démo : Roques facettes, damas, gravure = 358,00 €', async ({ page }) => {
  await page.goto('/modele/le-roques');
  await expect(page.getByRole('heading', { level: 1, name: 'Le Roques' })).toBeVisible();
  await page.getByRole('button', { name: /Corne noire à facettes/ }).first().click();
  await page.getByRole('button', { name: /^Damas/ }).click();
  await expect(page.getByText(euro('346,00 €')).first()).toBeVisible();
  await expect(page).toHaveURL(/manche=corne-noire-facettes/);
  await expect(page).toHaveURL(/lame=damas/);

  await page.getByText('Gravure sur la lame· Bêta').click();
  await page.getByRole('button', { name: 'Manuscrit' }).click();
  await page.getByLabel('Texte à graver').fill('Pour Jean');
  await expect(page.getByTestId('apercu-gravure').first()).toHaveText('Pour Jean');
  await expect(page.getByText(euro('358,00 €')).first()).toBeVisible();
  await expect(page.getByTestId('disponibilite')).toHaveText('Expédié sous 48 h');

  await page.getByRole('button', { name: /Ajouter au panier · 358,00/ }).click();
  const drawer = page.getByRole('dialog', { name: 'Ajouté au panier' });
  await expect(drawer).toBeVisible();
  await expect(drawer).toContainText('Pour Jean');
  await drawer.getByRole('link', { name: 'Voir le panier' }).click();

  await expect(page).toHaveURL(/\/panier$/);
  await expect(page.locator('#contenu').getByText(/Gravure\s: «\sPour Jean\s»/)).toBeVisible();
  await expect(page.locator('#contenu').getByText(/Style de gravure\s: Manuscrit/)).toBeVisible();
  await expect(page.getByTestId('livraison')).toHaveText('Offerte');
  await expect(page.getByTestId('total')).toHaveText(euro('358,00 €'));
  await noHorizontalScroll(page);

  await page.getByRole('button', { name: 'Passer commande' }).click();
  await expect(page.getByText('Le paiement sera branché lors du passage sur Shopify.')).toBeVisible();
});

test('livraison : 9,00 € sous 100 €, offerte au-delà', async ({ page }) => {
  await page.goto('/modele/le-montagnol');
  await page.getByRole('button', { name: /Ajouter au panier · 47,00/ }).click();
  await page.getByRole('dialog').getByRole('link', { name: 'Voir le panier' }).click();
  await expect(page.getByTestId('livraison')).toHaveText(euro('9,00 €'));
  await expect(page.locator('#contenu').getByText(euro('Plus que 53,00 € pour la livraison offerte'))).toBeVisible();
  await page.locator('#contenu').getByRole('button', { name: 'Ajouter un exemplaire' }).click();
  await page.locator('#contenu').getByRole('button', { name: 'Ajouter un exemplaire' }).click();
  await expect(page.getByTestId('livraison')).toHaveText('Offerte');
  await expect(page.getByTestId('total')).toHaveText(euro('141,00 €'));
});

test('une combinaison impossible bascule sur la première compatible', async ({ page }) => {
  await page.goto('/modele/le-roques?manche=chene');
  await expect(page.getByText(euro('73,00 €')).first()).toBeVisible();
  await page.getByRole('button', { name: /^Damas/ }).click();
  await expect(page.getByText('Le damas se propose en bois ou en corne : nous avons choisi la corne noire à facettes.')).toBeVisible();
  await expect(page.getByText(euro('346,00 €')).first()).toBeVisible();
  await page.getByRole('button', { name: 'Cran plat' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Le Roques cran plat');
  // le damas choisi est conservé : il existe aussi sur le cran plat (480 €), l'inox est à 220 €
  await expect(page.getByText(euro('480,00 €')).first()).toBeVisible();
  await page.getByRole('button', { name: /^Inox 14C28/ }).click();
  await expect(page.getByText(euro('220,00 €')).first()).toBeVisible();
});

test('revendeurs : trouver Toulouse', async ({ page }) => {
  await page.goto('/revendeurs');
  await page.getByLabel('Ville ou code postal').fill('Toulouse');
  await expect(page.getByRole('button', { name: /Habiague/ })).toBeVisible();
  await expect(page.getByText(/^5 adresses$/)).toBeVisible();
});

test('langue : structure prête, contenu français en repli', async ({ page }) => {
  await page.goto('/en/modele/le-roques');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('heading', { level: 1, name: 'Le Roques' })).toBeVisible();
  await expect(page.locator('body')).not.toContainText('TODO');
});

test('prix exacts du site sur un échantillon de fiches', async ({ page }) => {
  for (const [path, price] of [
    ['/modele/l-ariegeois?manche=corne-blonde', '105,00 €'],
    ['/modele/l-ariegeois?mecanisme=cran-plat&manche=ivoire-phacochere', '440,00 €'],
    ['/modele/le-grat?manche=corne-noire-facettes', '108,00 €'],
    ['/modele/le-capi?manche=tout-inox', '100,00 €'],
    ['/modele/le-phasme?manche=palmier&lame=damas', '430,00 €'],
    ['/modele/l-ariegeois-de-table?format=duo', '186,00 €'],
    ['/modele/le-roques?manche=corne-blonde&lame=damas', '340,00 €'],
    ['/produit/le-calla?format=coffret-6', '556,00 €'],
    ['/modele/le-montagnol', '47,00 €'],
    ['/produit/le-charognard', '199,00 €'],
    ['/produit/coffret-chef-office-grat', '192,00 €'],
  ] as const) {
    await page.goto(path);
    await expect(page.getByText(euro(price)).first(), path).toBeVisible();
  }
});

test('navigation : Pliants, Tables, Cuisines, Fixes, Idées cadeaux, À propos', async ({ page, isMobile }) => {
  test.skip(!!isMobile, 'menu desktop');
  await page.goto('/');
  const nav = page.getByRole('navigation', { name: 'Navigation principale' }).first();
  for (const name of ['Pliants', 'Tables', 'Cuisines', 'Fixes', 'Idées cadeaux', 'À propos']) await expect(nav.getByRole('link', { name, exact: true })).toBeVisible();
  await expect(nav.getByRole('link', { name: 'Prestige', exact: true })).toHaveCount(0);
  await nav.getByRole('link', { name: 'À propos', exact: true }).hover();
  await expect(page.locator('[data-mega]').getByRole('link', { name: 'Revendeurs' })).toBeVisible();
});

test('Ariégeois à friction : expédié sous 48 h, livré avec son fourreau', async ({ page }) => {
  await page.goto('/modele/l-ariegeois?manche=chene');
  await expect(page.getByTestId('disponibilite')).toHaveText('Expédié sous 48 h');
  await expect(page.getByText('Fourreau synthétique').first()).toBeVisible();
});

test('revendeurs : recherche transmise depuis l’accueil', async ({ page }) => {
  await page.goto('/revendeurs?q=Toulouse');
  await expect(page.getByLabel('Ville ou code postal')).toHaveValue('Toulouse');
  await expect(page.getByText(/^5 adresses$/)).toBeVisible();
});

test('curseur : aucun curseur personnalisé', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.cursor')).toHaveCount(0);
  expect(await page.evaluate(() => getComputedStyle(document.body).cursor)).not.toBe('none');
});

test('pages fusionnées : redirections et rubrique suivante', async ({ page }) => {
  for (const [from, to] of [
    ['/couteaux/prestige', '/couteaux/poche'],
    ['/la-maison/brevets', '/la-maison/notre-gamme#brevets'],
    ['/conseils-entretien', '/guide-des-aciers#entretien'],
    ['/la-maison/visite-virtuelle', '/presse#visite'],
    ['/la-maison/ils-nous-font-confiance', '/revendeurs'],
  ] as const) {
    await page.goto(from);
    await expect(page, from).toHaveURL(new RegExp(to.replace(/[#/]/g, '\\$&') + '$'));
  }
  await page.goto('/la-maison/la-fabrication');
  await expect(page.getByRole('navigation', { name: 'Rubrique suivante' })).toContainText('Gamme & brevets');
});

test('étui en option sur la fiche, et trouvé par modèle dans les accessoires', async ({ page }) => {
  await page.goto('/modele/l-ariegeois?manche=chene');
  const etui = page.getByRole('group', { name: /Étui/ });
  await expect(etui).toBeVisible();
  await page.goto('/couteaux/accessoires');
  await page.getByLabel('Votre couteau').selectOption({ label: 'Le Roques' });
  await expect(page.locator('#etuis')).toContainText(/petit modèle/);
});

test('friction ou système : les plans d’Olivier, légendés', async ({ page }) => {
  await page.goto('/friction-ou-systeme');
  await expect(page.getByRole('img', { name: /Plan de L’Ariégeois/ })).toBeVisible();
  await expect(page.getByText('Le clou de butée')).toBeVisible();
  await expect(page.getByText('Les goupilles')).toBeVisible();
});

test('pied de page : une seule barre, sans Pinterest ni lien vers les peignes', async ({ page }) => {
  await page.goto('/');
  const footer = page.locator('footer');
  await expect(footer).toContainText('Mentions légales');
  await expect(footer).not.toContainText(/pinterest/i);
  await expect(page.locator('a[href*="peigne"]')).toHaveCount(0);
});
