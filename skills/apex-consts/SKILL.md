---
name: apex-consts
description: Constants for picklist values, record type names, profile names and other fixed texts in Apex with Apex Consts (Consts.cls), used as Consts.ACCOUNT.TYPE.PROSPECT. Use when Apex code compares, sets or filters by a hard-coded text such as a status, type, stage, record type or profile name, when adding constants for an object, or when reviewing code with repeated literal values, in a project that contains Consts.cls.
---

# Apex Consts

All constants are read through one class: `Consts.<OBJECT>.<FIELD>.<VALUE>`. Each object has its own class, such as `AccountConsts`, and `Consts` gives access to it.

```apex
accountRecord.Type = Consts.ACCOUNT.TYPE.PROSPECT;

List<Account> accounts = [SELECT Id FROM Account WHERE Rating = :Consts.ACCOUNT.RATING.HOT];
```

## Rules

1. Don't write a picklist value, record type name, profile name or other fixed org value as text in Apex, also not in tests. Use a constant.
2. Look in `Consts.cls` and the object's `<Object>Consts` class first. Add a missing value there. Don't create `private static final String` copies in your class.
3. Always read through `Consts`. Never call `AccountConsts.INSTANCE` directly.
4. One class per object, one inner class per field. Never put all values in one class.
5. The constant holds the **API value** of the picklist, not its label. Check it in the field's metadata file (`objects/<Object>/fields/<Field>.field-meta.xml`) or in the org, and don't guess it. The values that come with the library are Salesforce defaults and can differ from your org.
6. Texts shown to users belong in Custom Labels, and values that admins change belong in Custom Metadata. Neither belongs here.

## Adding constants for an object

1. Create `<Object>Consts.cls`. Drop `__c` from a custom object's name: `InvoiceConsts` for `Invoice__c`.

```apex
@SuppressWarnings('PMD.FieldNamingConventions, PMD.EmptyStatementBlock')
public class CaseConsts {
    public static final CaseConsts INSTANCE = new CaseConsts();

    public final String API_NAME = Case.SObjectType.getDescribe().getName();

    public final Status STATUS = new Status();
    public final Priority PRIORITY = new Priority();

    public class Status {
        public final String NEW_CASE = 'New';
        public final String WORKING = 'Working';
        public final String CLOSED = 'Closed';
    }

    public class Priority {
        public final String HIGH = 'High';
        public final String MEDIUM = 'Medium';
        public final String LOW = 'Low';
    }

    private CaseConsts() {}
}
```

2. Add it to `Consts.cls`, next to the others:

```apex
public static final CaseConsts CASE_RECORD {
    get {
        return CaseConsts.INSTANCE;
    }
}
```

3. Use it: `caseRecord.Status = Consts.CASE_RECORD.STATUS.NEW_CASE;`

- Names are in `UPPER_SNAKE_CASE`, based on the value: `Closed Won` becomes `CLOSED_WON`.
- If the name is a reserved word in Apex, such as `NEW` or `CASE`, add a word: `NEW_CASE`, `CASE_RECORD`.
- Values of the inner classes are `public final String`, without `static`.
- The library's test class checks that each entry of `Consts` is not `null`. Add a line for your object.

## Where constants don't work

`switch on` accepts only literal values, so `when Consts.ACCOUNT.RATING.HOT` doesn't compile. Use `if` / `else if`:

```apex
if (accountRecord.Rating == Consts.ACCOUNT.RATING.HOT) {
    // ...
} else if (accountRecord.Rating == Consts.ACCOUNT.RATING.WARM) {
    // ...
}
```

Annotation arguments need literal values too.

## Common mistakes

| Mistake | Fix |
|---|---|
| `new AccountConsts()` | The constructor is private. Use `Consts.ACCOUNT` |
| `AccountConsts.TYPE.PROSPECT` | `Consts.ACCOUNT.TYPE.PROSPECT` |
| `when Consts.ACCOUNT.TYPE.PROSPECT` | `if` / `else if` |
| A constant with the picklist label | Use the API value |
| `Consts.ACCOUNT.TYPE.PROSPECT` in production and `'Prospect'` in the test | Use the constant in both |
| A constant that nobody uses | Add values when you need them, not the whole picklist |
