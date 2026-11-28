# 硬性規則的實際樣貌

規則見 [CODING_STANDARDS.md](../../CODING_STANDARDS.md)。不確定某條規則如何落地時讀取。

每組只示範一條規則，片段僅供說明。文字本身已經夠清楚的規則不附範例。

## 規則 3：行為差異用另寫方法

```ts
// before：呼叫端看不出 true 代表什麼
formatDate(date: Date, withTime: boolean): string {
  const options: Intl.DateTimeFormatOptions = withTime
    ? { dateStyle: 'medium', timeStyle: 'short' }
    : { dateStyle: 'medium' };
  return new Intl.DateTimeFormat('zh-TW', options).format(date);
}
formatDate(publishedAt, true);

// after：方法名稱直接說明行為
formatDate(date: Date): string {
  return new Intl.DateTimeFormat('zh-TW', { dateStyle: 'medium' }).format(date);
}
formatDateTime(date: Date): string {
  return new Intl.DateTimeFormat('zh-TW', { dateStyle: 'medium', timeStyle: 'short' }).format(date);
}
formatDateTime(publishedAt);
```

## 規則 4：單筆與多筆走同一條路徑

```ts
// before：只漏填一欄時另開分支，兩段文案要分開維護
if (missingFields.length === 1) {
  this.alertText.set(`請填寫${missingFields[0].label}`);
} else {
  this.alertText.set(`請填寫：${missingFields.map((field) => field.label).join('、')}`);
}

// after
this.alertText.set(`請填寫：${missingFields.map((field) => field.label).join('、')}`);
```

## 規則 5：規格指定的順序定義成 class 層級常數

```ts
// before：順序藏在方法裡，要讀完實作才知道規格
sortSections(sections: Array<Section>): Array<Section> {
  const order = [SectionType.Achievement, SectionType.Project, SectionType.Talk];
  return [...sections].sort((a, b) => order.indexOf(a.type) - order.indexOf(b.type));
}

// after：規格一眼可見，改順序只動常數
/** 區塊在頁面上的顯示順序 */
private readonly SECTION_ORDER = [SectionType.Achievement, SectionType.Project, SectionType.Talk];

sortSections(sections: Array<Section>): Array<Section> {
  return [...sections].sort((a, b) => this.SECTION_ORDER.indexOf(a.type) - this.SECTION_ORDER.indexOf(b.type));
}
```

## 規則 6：不符條件先 guard 早退

```ts
// before
submit() {
  if (this.form.valid) {
    if (!this.isSending()) {
      this.send();
    }
  }
}

// after
submit() {
  if (this.form.invalid || this.isSending()) return;
  this.send();
}
```

## 規則 7：中間結果走參數

```ts
// before：多一個欄位只為了把資料交給下一個方法
private missingLabels: Array<string> = [];

handleMissingFields(fields: Array<RequiredField>) {
  this.missingLabels = fields.map((field) => field.label);
  this.showMissingMessage();
}
private showMissingMessage() {
  this.alertText.set(`請填寫：${this.missingLabels.join('、')}`);
}

// after
handleMissingFields(fields: Array<RequiredField>) {
  this.showMissingMessage(fields.map((field) => field.label));
}
private showMissingMessage(labels: Array<string>) {
  this.alertText.set(`請填寫：${labels.join('、')}`);
}
```

## 規則 8：沒有獨立職責的邏輯就地處理

```ts
// before：只用一次、只有一步的 helper，讀者要多跳一次
private getLabels(fields: Array<RequiredField>): Array<string> {
  return fields.map((field) => field.label);
}
const labels = this.getLabels(missingFields);

// after
const labels = missingFields.map((field) => field.label);
```

## 規則 9：註解說明為什麼

```ts
// before：重述程式碼
// 排序
const sections = this.sortSections(response.sections);

// after：說明程式碼看不出的原因
// API 回傳順序不固定，依規格順序顯示
const sections = this.sortSections(response.sections);
```

## 規則 12：固定語意的代碼用 enum

```ts
// before：2 是什麼要去查 API 文件
if (project.status === 2) {
  return;
}

// after
/** 作品狀態（API：0 草稿、1 公開、2 封存） */
enum ProjectStatus {
  Draft = 0,
  Published = 1,
  Archived = 2,
}

if (project.status === ProjectStatus.Archived) {
  return;
}
```
