# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e\test-exemple.spec.ts >> Register Page >> TC01 - Test register page
- Location: tests\e2e\test-exemple.spec.ts:4:7

# Error details

```
Error: locator.setChecked: Error: strict mode violation: getByRole('radio', { name: 'Male' }) resolved to 2 elements:
    1) <input id="male" type="radio" value="male" name="gender"/> aka getByRole('radio', { name: 'Male', exact: true })
    2) <input id="female" type="radio" name="gender" value="female"/> aka getByRole('radio', { name: 'Female' })

Call log:
  - waiting for getByRole('radio', { name: 'Male' })

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e2]:
    - paragraph [ref=e3]: Tuyển sinh khoá học Playwright Master Class
    - link "Tìm hiểu thêm" [ref=e4] [cursor=pointer]:
      - /url: https://playwrightvn.com/playwright-master-class-from-zero-to-hero/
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
  1  | import { BasePage } from "@base/BasePage";
  2  | import { Locator, Page } from "@playwright/test";
  3  | 
  4  | export class RegisterPage extends BasePage {  
  5  |   // 1. Khai báo thuộc tính ở đây (phạm vi toàn class)
  6  |   readonly lession1_registerPage: Locator;
  7  |   readonly usernameoremail: Locator;
  8  |   readonly password: Locator;
  9  |   readonly gender: Locator;
  10 |   
  11 |  
  12 | 
  13 |   
  14 |   
  15 |   constructor(page: Page) {
  16 |     super(page);
  17 |     this.lession1_registerPage = page.getByRole('link', { name: 'Bài học 1: Register Page (có đủ các element)' })
  18 |     this.usernameoremail = page.getByRole('textbox', { name: 'Username:' })
  19 |     this.password = page.getByRole('textbox', { name: 'Username:' })
  20 |     this.gender = page.getByRole('radio', { name: 'Male' })
  21 |     
  22 |   }
  23 | 
  24 |   async clickLession1() {
  25 |       await this.lession1_registerPage.click();
  26 |   }
  27 | 
  28 |   async fillUsernameoremail() {
  29 |     await this.usernameoremail.fill("long123");
  30 |   }
  31 | 
  32 |   async fillPassword() {
  33 |     await this.password.fill("long123");
  34 |   }
  35 | 
  36 |   async selectGender() {
> 37 |     await this.gender.setChecked(true);
     |                       ^ Error: locator.setChecked: Error: strict mode violation: getByRole('radio', { name: 'Male' }) resolved to 2 elements:
  38 |   }
  39 | 
  40 | 
  41 | 
  42 | 
  43 | 
  44 | 
  45 | }
```