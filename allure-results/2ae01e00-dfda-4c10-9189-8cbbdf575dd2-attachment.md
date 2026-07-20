# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e\test-exemple.spec.ts >> Register Page >> TC01 - Test register page
- Location: tests\e2e\test-exemple.spec.ts:4:7

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('radio', { name: 'Male' })
Expected: visible
Error: strict mode violation: getByRole('radio', { name: 'Male' }) resolved to 2 elements:
    1) <input id="male" type="radio" value="male" name="gender"/> aka getByRole('radio', { name: 'Male', exact: true })
    2) <input id="female" type="radio" name="gender" value="female"/> aka getByRole('radio', { name: 'Female' })

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for getByRole('radio', { name: 'Male' })

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e2]:
    - paragraph [ref=e3]: Cộng đồng Playwright Việt Nam với hơn 20K members
    - link "Tìm hiểu thêm" [ref=e4] [cursor=pointer]:
      - /url: https://www.facebook.com/groups/playwright.automation.test
  - generic [ref=e5]:
    - heading "User Registration" [level=1] [ref=e6]
    - generic [ref=e7]:
      - generic [ref=e8]:
        - generic [ref=e9]: "Username:"
        - textbox "Username:" [active] [ref=e10]: long123
      - generic [ref=e11]:
        - generic [ref=e12]: "Email:"
        - textbox "Email:" [ref=e13]
      - generic [ref=e14]:
        - generic [ref=e15]: "Gender:"
        - generic [ref=e16]:
          - generic [ref=e17]:
            - radio "Male" [ref=e18]
            - generic [ref=e19]: Male
          - generic [ref=e20]:
            - radio "Female" [ref=e21]
            - generic [ref=e22]: Female
      - generic [ref=e23]:
        - generic [ref=e24]: "Hobbies:"
        - generic [ref=e25]:
          - generic [ref=e26]:
            - checkbox "Reading" [ref=e27]
            - generic [ref=e28]: Reading
          - generic [ref=e29]:
            - checkbox "Traveling" [ref=e30]
            - generic [ref=e31]: Traveling
          - generic [ref=e32]:
            - checkbox "Cooking" [ref=e33]
            - generic [ref=e34]: Cooking
      - generic [ref=e35]:
        - generic [ref=e36]: "Interests:"
        - listbox "Interests:" [ref=e37]:
          - option "Technology" [ref=e38]
          - option "Science" [ref=e39]
          - option "Art" [ref=e40]
          - option "Music" [ref=e41]
          - option "Sports" [ref=e42]
      - generic [ref=e43]:
        - generic [ref=e44]: "Country:"
        - combobox "Country:" [ref=e45]:
          - option "United States" [selected]
          - option "Canada"
          - option "United Kingdom"
          - option "Australia"
      - generic [ref=e46]:
        - generic [ref=e47]: "Date of Birth:"
        - textbox "Date of Birth:" [ref=e48]
      - generic [ref=e49]:
        - generic [ref=e50]: "Profile Picture:"
        - button "Profile Picture:" [ref=e51]
      - generic [ref=e52]:
        - generic [ref=e53]: "Biography:"
        - textbox "Biography:" [ref=e54]
      - generic [ref=e55]:
        - generic [ref=e56]: "Rate Us:"
        - generic [ref=e57]:
          - slider "Rate Us:" [ref=e58]: "5"
          - generic [ref=e59]: "5"
      - generic [ref=e60]:
        - generic [ref=e61]: "Favorite Color:"
        - generic [ref=e62]:
          - textbox [ref=e63]: "#ff0000"
          - generic [ref=e64]: "#ff0000"
      - generic [ref=e65]:
        - generic [ref=e66]: "Newsletter:"
        - generic [ref=e67]:
          - generic [ref=e68]: Hover over me
          - checkbox "Subscribe" [ref=e69]
          - generic [ref=e70]: Subscribe
      - generic [ref=e71]:
        - generic [ref=e72]: "Enable Feature:"
        - generic [ref=e73]:
          - checkbox "Enable Feature:"
      - generic [ref=e75]:
        - generic [ref=e76]: "Star Rating:"
        - generic [ref=e79]: "0"
      - generic [ref=e80]:
        - generic [ref=e81]: "Custom Date:"
        - textbox "Custom Date:" [ref=e82] [cursor=pointer]
      - button "Register" [ref=e84] [cursor=pointer]
    - table [ref=e85]:
      - rowgroup [ref=e86]:
        - row "STT Username Email Information Actions" [ref=e87]:
          - columnheader "STT" [ref=e88]
          - columnheader "Username" [ref=e89]
          - columnheader "Email" [ref=e90]
          - columnheader "Information" [ref=e91]
          - columnheader "Actions" [ref=e92]
      - rowgroup
    - iframe [ref=e93]:
      - generic [ref=f1e2]:
        - heading "Example Domain" [level=1] [ref=f1e3]
        - paragraph [ref=f1e4]: This domain is for use in documentation examples without needing permission. Avoid use in operations.
        - paragraph [ref=f1e5]:
          - link "Learn more" [ref=f1e6] [cursor=pointer]:
            - /url: https://iana.org/domains/example
  - link "Trở về trang chủ" [ref=e94] [cursor=pointer]:
    - /url: index.html
```

# Test source

```ts
  37  |                 `[FAIL] | step="${stepDescription}" | reason="${error instanceof Error ? error.message : String(error)}"`
  38  |             );
  39  | 
  40  |             // Only capture screenshot if page is still active
  41  |             // to avoid compounding errors on top of the original failure
  42  |             if (!this.page.isClosed()) {
  43  |                 const screenshot = await this.page.screenshot({ fullPage: true, timeout: 5000 });
  44  |                 await test.info().attach(stepDescription, {
  45  |                     body: screenshot,
  46  |                     contentType: 'image/png',
  47  |                 });
  48  |             }
  49  |         } catch (screenshotError) {
  50  |             // Do not throw — preserve the original test error
  51  |             console.warn(
  52  |                 `[WARN] | step="${stepDescription}" | reason="${screenshotError instanceof Error ? screenshotError.message : String(screenshotError)}"`
  53  |             );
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
> 137 |             await expect(locator).toBeVisible();
      |                                   ^ Error: expect(locator).toBeVisible() failed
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
  154 |             await locator.selectOption({ value });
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
```