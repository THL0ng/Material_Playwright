# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e\test-exemple.spec.ts >> Register Page >> TC01 - Test register page
- Location: tests\e2e\test-exemple.spec.ts:4:7

# Error details

```
Error: locator.selectOption: Target page, context or browser has been closed
Call log:
  - waiting for getByLabel('Interests:')
    - locator resolved to <select multiple id="interests" name="interests">…</select>
  - attempting select option action
    2 × waiting for element to be visible and enabled
      - did not find some options
    - retrying select option action
    - waiting 20ms
    2 × waiting for element to be visible and enabled
      - did not find some options
    - retrying select option action
      - waiting 100ms
    37 × waiting for element to be visible and enabled
       - did not find some options
     - retrying select option action
       - waiting 500ms

```

# Test source

```ts
  54  |         }
  55  |     }
  56  | 
  57  | 
  58  | 
  59  |     //----------------------------------------------------------------------------------------------------------------------
  60  |     // ACTIONS
  61  |     //----------------------------------------------------------------------------------------------------------------------
  62  | 
  63  | 
  64  |     protected async click(locator: Locator, stepName: string, options: { timeout?: number } = {}): Promise<void> {
  65  |         const timeout = options.timeout ?? CONFIG.TIMEOUTS.UI_ACTION;
  66  | 
  67  |         await this.performAction(`Click: ${stepName}`, async () => {
  68  |             await expect(locator).toBeVisible({ timeout });
  69  |             await expect(locator).toBeEnabled({ timeout });
  70  |             await locator.click();
  71  |         });
  72  |     }
  73  | 
  74  |     protected async forceClick(locator: Locator, stepName: string): Promise<void> {
  75  |         await this.performAction(`Force Click: ${stepName}`, async () => {
  76  |             await expect(locator).toBeAttached();
  77  |             await locator.click({ force: true });
  78  |         });
  79  |     }
  80  | 
  81  |     protected async hover(locator: Locator, stepName: string, options: { timeout?: number } = {}): Promise<void> {
  82  |         const timeout = options.timeout ?? CONFIG.TIMEOUTS.UI_ACTION;
  83  | 
  84  |         await this.performAction(`Hover: ${stepName}`, async () => {
  85  |             await expect(locator).toBeVisible({ timeout });
  86  | 
  87  |             await locator.scrollIntoViewIfNeeded();
  88  | 
  89  |             await locator.hover();
  90  |         });
  91  |     }
  92  | 
  93  |     /**
  94  |  * 1. Fill trực tiếp: Tốc độ cao, dùng cho input chuẩn.
  95  |  */
  96  |     protected async fillField(locator: Locator, value: string, fieldName: string): Promise<void> {
  97  |         await this.performAction(`Fill: ${fieldName}`, async () => {
  98  |             await expect(locator).toBeVisible();
  99  |             await locator.clear();
  100 |             await locator.fill(value);
  101 |             await expect(locator).toHaveValue(value);
  102 |         });
  103 |     }
  104 | 
  105 |     /**
  106 |      * 2. Type từng ký tự: Dùng khi cần trigger sự kiện bàn phím (autocomplete/search).
  107 |      */
  108 |     protected async typeField(locator: Locator, value: string, fieldName: string, delay: number = 20): Promise<void> {
  109 |         await this.performAction(`Type: ${fieldName}`, async () => {
  110 |             await expect(locator).toBeVisible();
  111 |             await locator.clear();
  112 |             await locator.pressSequentially(value, { delay });
  113 |         });
  114 |     }
  115 | 
  116 |     /**
  117 |      * 3. Rich Text: Dùng cho các thẻ contenteditable (editor).
  118 |      */
  119 |     protected async fillRichText(locator: Locator, value: string, fieldName: string, delay: number = 20): Promise<void> {
  120 |         await this.performAction(`RichText: ${fieldName}`, async () => {
  121 |             await expect(locator).toBeVisible();
  122 |             await locator.click();
  123 |             await locator.selectText(); // Chọn hết thay vì clear
  124 |             await locator.pressSequentially(value, { delay });
  125 |             await expect(locator).toContainText(value);
  126 |         });
  127 |     }
  128 | 
  129 |     protected async setCheckbox(
  130 |         locator: Locator,
  131 |         isChecked: boolean,
  132 |         fieldName: string
  133 |     ): Promise<void> {
  134 |         const actionLabel = isChecked ? 'Check' : 'Uncheck';
  135 | 
  136 |         await this.performAction(`Checkbox: ${fieldName} (${actionLabel})`, async () => {
  137 |             await expect(locator).toBeVisible();
  138 | 
  139 |             const currentState = await locator.isChecked();
  140 |             if (currentState !== isChecked) {
  141 |                 await (isChecked ? locator.check() : locator.uncheck());
  142 |             }
  143 |             await expect(locator).toBeChecked({ checked: isChecked });
  144 |         });
  145 |     }
  146 | 
  147 |     protected async selectDefaultDropdownByValue(
  148 |         locator: Locator,
  149 |         value: string,
  150 |         fieldName: string
  151 |     ): Promise<void> {
  152 |         await this.performAction(`Dropdown Value: ${fieldName}`, async () => {
  153 |             await expect(locator).toBeVisible();
> 154 |             await locator.selectOption({ value });
      |                           ^ Error: locator.selectOption: Target page, context or browser has been closed
  155 |             await expect(locator).toHaveValue(value);
  156 |         });
  157 |     }
  158 | 
  159 |     protected async selectDefaultDropdownByLabel(
  160 |         locator: Locator,
  161 |         label: string,
  162 |         fieldName: string
  163 |     ): Promise<void> {
  164 |         await this.performAction(`Dropdown Label: ${fieldName}`, async () => {
  165 |             await expect(locator).toBeVisible();
  166 |             await locator.selectOption({ label });
  167 |             await expect(locator.locator('option:checked')).toHaveText(label);
  168 |         });
  169 |     }
  170 | 
  171 |     protected async selectRandomDropdown(
  172 |         locator: Locator,
  173 |         fieldName: string,
  174 |         hasPlaceholder: boolean = true
  175 |     ): Promise<string> {
  176 |         return this.performAction<string>(`Dropdown Random: ${fieldName}`, async () => {
  177 |             await expect(locator).toBeVisible();
  178 | 
  179 |             const options = locator.locator('option');
  180 |             const count = await options.count();
  181 |             const startIndex = hasPlaceholder ? 1 : 0;
  182 | 
  183 |             if (count <= startIndex) {
  184 |                 throw new Error(`Field "${fieldName}" không đủ option (count=${count})`);
  185 |             }
  186 | 
  187 |             const randomIndex = Math.floor(Math.random() * (count - startIndex)) + startIndex;
  188 |             const selectedOption = options.nth(randomIndex);
  189 | 
  190 |             const value = (await selectedOption.getAttribute('value') ?? await selectedOption.innerText()).trim();
  191 | 
  192 |             if (!value) throw new Error(`Option tại index ${randomIndex} không có giá trị`);
  193 | 
  194 |             await locator.selectOption(value);
  195 |             await expect(locator).toHaveValue(value);
  196 |             return value;
  197 |         });
  198 |     }
  199 | 
  200 |     protected async selectRandomCustomDropdown(
  201 |         triggerLocator: Locator,
  202 |         listLocator: Locator,
  203 |         optionLocator: Locator,
  204 |         fieldName: string,
  205 |         disabledSelector: string = ''
  206 |     ): Promise<string> {
  207 |         return this.performAction<string>(`Custom Dropdown Random: ${fieldName}`, async () => {
  208 |             await triggerLocator.click();
  209 |             await listLocator.waitFor({ state: 'visible' });
  210 | 
  211 |             const baseDisabled = '[disabled], [aria-disabled="true"], .is-disabled, .disabled';
  212 |             const fullDisabledSelector = disabledSelector ? `${baseDisabled}, ${disabledSelector}` : baseDisabled;
  213 | 
  214 |             // Lọc các option khả dụng
  215 |             const activeOptions = optionLocator.filter({
  216 |                 hasNot: this.page.locator(fullDisabledSelector),
  217 |             });
  218 | 
  219 |             const count = await activeOptions.count();
  220 |             if (count === 0) throw new Error(`Field "${fieldName}" không có option khả dụng`);
  221 | 
  222 |             const randomIndex = Math.floor(Math.random() * count);
  223 |             const randomOption = activeOptions.nth(randomIndex);
  224 |             const text = (await randomOption.innerText()).trim();
  225 | 
  226 |             await randomOption.click();
  227 |             await expect(listLocator).toBeHidden();
  228 | 
  229 |             return text;
  230 |         });
  231 |     }
  232 | 
  233 |     protected async getText(locator: Locator, fieldName: string): Promise<string> {
  234 |         return this.performAction<string>(`Get Text: ${fieldName}`, async () => {
  235 |             await expect(locator).toBeVisible();
  236 |             const text = (await locator.innerText()).trim();
  237 |             return text;
  238 |         });
  239 |     }
  240 | 
  241 | 
  242 |     protected async getAttribute(locator: Locator, attributeName: string, fieldName: string): Promise<string | null> {
  243 |         return this.performAction<string | null>(`Get Attribute [${attributeName}]: ${fieldName}`, async () => {
  244 |             await expect(locator).toBeVisible();
  245 |             return await locator.getAttribute(attributeName);
  246 |         });
  247 |     }
  248 | 
  249 |     protected async uploadFile(
  250 |         locator: Locator,
  251 |         filePaths: string | string[],
  252 |         fieldName: string,
  253 |         options: { timeout?: number } = {}
  254 |     ): Promise<void> {
```