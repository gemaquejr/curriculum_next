import { expect, test } from "@playwright/test";

test.describe("Currículo digital — Trajetória profissional e acadêmica", () => {
    test.beforeEach(async ({ page }) => {
        await page.goto("/");
    });

    test("deve apresentar a pós-graduação em andamento", async ({
        page,
    }) => {
        const education = page.locator("#education");

        const postgraduate = education
            .getByRole("listitem")
            .filter({
                has: page.getByText(
                    "Universidade Pitágoras Unopar Anhanguera",
                    { exact: true },
                ),
            });

        await expect(postgraduate).toHaveCount(1);

        await expect(
            postgraduate.getByRole("heading", {
                name: "Desenvolvimento Web Full Stack",
                exact: true,
            }),
        ).toBeVisible();

        await expect(
            postgraduate.getByText("Pós-graduação", {
                exact: true,
            }),
        ).toBeVisible();

        await expect(
            postgraduate.getByText("Em andamento", {
                exact: true,
            }),
        ).toBeVisible();
    });

    test("deve apresentar a previsão de conclusão da pós-graduação", async ({
        page,
    }) => {
        const education = page.locator("#education");

        await expect(
            education.getByText(
                /Dez\.?\s+2026 — Previsão: Set\.?\s+2027/i
            ),
        ).toBeVisible();
    });

    test("deve apresentar as competências em desenvolvimento", async ({
        page,
    }) => {
        const education = page.locator("#education");

        await expect(
            education.getByRole("heading", {
                name: "Competências em desenvolvimento",
                exact: true,
            }),
        ).toBeVisible();

        await expect(
            education.getByText("360 horas", {
                exact: true,
            }),
        ).toBeVisible();
    });

    test("deve apresentar a experiência atual na Haganá", async ({
        page,
    }) => {
        const experience = page.locator("#experience");

        const hagana = experience
            .locator("ol > li")
            .filter({
                has: page.getByRole("heading", {
                    name: "Segurança Patrimonial",
                    exact: true,
                }),
            });

        await expect(hagana).toHaveCount(1);

        await expect(
            hagana.getByText("Grupo Haganá", {
                exact: true,
            }),
        ).toBeVisible();

        await expect(
            hagana.getByText(/Mar\.?\s+2026 — Atual/i),
        ).toBeVisible();
    });

    test("deve priorizar a experiência como desenvolvedor Full Stack", async ({
        page,
    }) => {
        const experience = page.locator("#experience");

        const titles = experience.locator(
            "ol > li h3",
        );

        await expect(titles).toHaveText([
            "Desenvolvedor Full Stack",
            "Segurança Patrimonial",
            "Funcionário de Saúde",
            "Agente Censitário",
            "Bolsista de Iniciação Científica",
        ]);
    });
});