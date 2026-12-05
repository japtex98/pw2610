import {test as base } from "@playwright/test";
import { LoginPage } from "../pages/login.page";
import { TablePage } from "../pages/table.page";
import { DropdownPage } from "../pages/dropdown.page";
import { ContextMenuPage } from "../pages/context_menu.page";
import { StatusCodePage } from "../pages/status_code.page";
import { KeyPressPage } from "../pages/key_press.page";
import { JavaScriptAlertsPage } from "../pages/javascript_alerts.page";
import { IframePage, TinyMcePage } from "../pages/iframe.page";
import { HoverPage } from "../pages/hover.page";
import { HorizontalSliderPage } from "../pages/horizontal_slider.page";
import { DragAndDropPage } from "../pages/drag_and_drop.page";
import { CheckboxPage } from "../pages/checkbox.page";

export const test = base.extend<{
    loginPage: LoginPage,
    tablePage: TablePage,
    dropdownPage: DropdownPage,
    contextMenuPage: ContextMenuPage,
    statusCodePage: StatusCodePage,
    keyPressPage: KeyPressPage,
    javaScriptAlertsPage: JavaScriptAlertsPage,
    iframePage: IframePage,
    tinyMcePage: TinyMcePage,
    hoverPage: HoverPage,
    horizontalSliderPage: HorizontalSliderPage,
    dragAndDropPage: DragAndDropPage,
    checkboxPage: CheckboxPage
}>({
    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },
    tablePage: async ({ page }, use) => {
        await use(new TablePage(page));
    },
    dropdownPage: async ({ page }, use) => {
        await use(new DropdownPage(page));
    },
    contextMenuPage: async ({ page }, use) => {
        await use(new ContextMenuPage(page));
    },
    statusCodePage: async ({ page }, use) => {
        await use(new StatusCodePage(page));
    },
    keyPressPage: async ({ page }, use) => {
        await use(new KeyPressPage(page));
    },
    javaScriptAlertsPage: async ({ page }, use) => {
        await use(new JavaScriptAlertsPage(page));
    },
    iframePage: async ({ page }, use) => {
        await use(new IframePage(page));
    },
    tinyMcePage: async ({ page }, use) => {
        await use(new TinyMcePage(page));
    },
    hoverPage: async ({ page }, use) => {
        await use(new HoverPage(page));
    },
    horizontalSliderPage: async ({ page }, use) => {
        await use(new HorizontalSliderPage(page));
    },
    dragAndDropPage: async ({ page }, use) => {
        await use(new DragAndDropPage(page));
    },
    checkboxPage: async ({ page }, use) => {
        await use(new CheckboxPage(page));
    }
});

export { expect } from "@playwright/test";