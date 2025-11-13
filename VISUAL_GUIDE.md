# 🎨 Programs Page - Visual Guide

## Overview
Makikita mo na ngayon ang complete Excel upload system sa Programs page!

---

## 📸 Page Layout

```
┌─────────────────────────────────────────────────────────────────┐
│  MIMAROPA EduAdmin Regional Program Management System           │
│  [Settings Icon]                                    [Settings]  │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│  📚 Program List                                                 │
│  Comprehensive student enrollment data with academic and         │
│  course information                                              │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│  FILTERS & ACTIONS                                               │
│                                                                  │
│  Filter by Province:    Institution Type:    Select School:     │
│  ┌─────────────────┐   ┌─────────────────┐  ┌───────────────┐  │
│  │ All Province   ▼│   │ All Inst. Type ▼│  │ All School   ▼│  │
│  └─────────────────┘   └─────────────────┘  └───────────────┘  │
│                                                                  │
│  Search Program:                                                 │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │ 🔍 Search programs...                                     │  │
│  └───────────────────────────────────────────────────────────┘  │
│                                                                  │
│  ┌──────────────────┐ ┌──────────────────┐ ┌─────────────────┐│
│  │ 📥 Download      │ │ 📤 Import        │ │ ➕ Add          ││
│  │    Template      │ │    Excel         │ │    Program      ││
│  │    (GREEN)       │ │    (PURPLE)      │ │    (BLUE)       ││
│  └──────────────────┘ └──────────────────┘ └─────────────────┘│
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│  ✅ SUCCESS NOTIFICATION (After Upload)                         │
│  ✓ Successfully imported 3 programs from PSU_Programs.xlsx      │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│  PROGRAMS TABLE                                                  │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │ School Name │ Province │ Type │ Program │ Level │ Status │  │
│  ├─────────────────────────────────────────────────────────────│
│  │ Palawan     │ Palawan  │ SUC  │ BS CS   │ Bach. │  NEW   │  │
│  │ State Univ. │          │(🟢)  │         │       │ (🟢)   │  │
│  ├─────────────────────────────────────────────────────────────│
│  │ Palawan     │ Palawan  │ SUC  │ BS IT   │ Bach. │EXISTING│  │
│  │ State Univ. │          │(🟢)  │         │       │ (🔵)   │  │
│  ├─────────────────────────────────────────────────────────────│
│  │ Palawan     │ Palawan  │ SUC  │ BS Educ │ Bach. │REMOVED │  │
│  │ State Univ. │          │(🟢)  │         │       │ (🔴)   │  │
│  └─────────────────────────────────────────────────────────────┘
└─────────────────────────────────────────────────────────────────┘
```

---

## 🎨 Color Coding

### Action Buttons:
```
┌──────────────────┐     ┌──────────────────┐     ┌──────────────────┐
│ 📥 Download     │     │ 📤 Import       │     │ ➕ Add          │
│   Template      │     │   Excel         │     │   Program       │
│                 │     │                 │     │                 │
│  #10B981 🟢     │     │  #7C3AED 🟣     │     │  #3B82F6 🔵     │
│  (Green)        │     │  (Purple)       │     │  (Blue)         │
└──────────────────┘     └──────────────────┘     └──────────────────┘
```

### Status Badges:
```
NEW             EXISTING        REMOVED
┌─────┐        ┌──────────┐    ┌─────────┐
│ NEW │        │ EXISTING │    │ REMOVED │
└─────┘        └──────────┘    └─────────┘
  🟢              🔵              🔴
Green           Blue            Red
```

### Institution Badges:
```
LUC             SUC             PRIVATE
┌─────┐        ┌─────┐         ┌─────────┐
│ LUC │        │ SUC │         │ PRIVATE │
└─────┘        └─────┘         └─────────┘
  🔵             🟢               🔴
Blue           Green            Pink
```

---

## 🔄 Upload Flow Animation

```
Step 1: Click "Import Excel"
┌──────────────────┐
│ 📤 Import       │ ← Click here
│   Excel         │
└──────────────────┘

Step 2: File Picker Opens
┌─────────────────────────────────┐
│  Select File to Upload          │
│                                  │
│  📄 PSU_Programs.xlsx           │
│  📄 MSU_Programs.csv            │
│  📄 DWC_Programs.xlsx           │
│                                  │
│     [Cancel]     [Open]          │
└─────────────────────────────────┘

Step 3: Uploading (2 seconds)
┌──────────────────┐
│ 📤 Uploading... │ ← Button disabled
└──────────────────┘
        ⏳

Step 4: Success Notification
┌──────────────────────────────────────────────┐
│ ✓ Successfully imported 3 programs from     │
│   PSU_Programs.xlsx                          │
└──────────────────────────────────────────────┘
          ↓
    (Auto-dismiss after 5 seconds)

Step 5: Data Appears in Table
┌─────────────────────────────────────────────┐
│ Programs Table                               │
│ ┌─────────────────────────────────────────┐ │
│ │ 3 programs now displayed                 │ │
│ │ Filters active                           │ │
│ │ Search enabled                           │ │
│ └─────────────────────────────────────────┘ │
└─────────────────────────────────────────────┘
```

---

## 📱 Responsive Views

### Desktop (1400px+):
```
┌─────────────────────────────────────────────────────────────────┐
│ [Province ▼] [Inst.Type ▼] [School ▼] [Search...] [DL] [UP] [+]│
└─────────────────────────────────────────────────────────────────┘
All in one row, side by side
```

### Tablet (768px - 1024px):
```
┌─────────────────────────────────────────────────────────────────┐
│ [Province ▼]        [Inst.Type ▼]        [School ▼]            │
│ [Search program....................................]            │
│ [Download Template]  [Import Excel]  [Add Program]             │
└─────────────────────────────────────────────────────────────────┘
Filters wrap, buttons on separate row
```

### Mobile (< 768px):
```
┌──────────────────────┐
│ [Province ▼]        │
│ [Inst.Type ▼]       │
│ [School ▼]          │
│ [Search............]│
│ [Download Template] │
│ [Import Excel]      │
│ [Add Program]       │
└──────────────────────┘
Vertical stack, full width
```

---

## ✨ Interactive Elements

### Hover Effects:

**Buttons on Hover**:
```
Normal:                 Hover:
┌──────────────┐       ┌──────────────┐
│ Import Excel │  →    │ Import Excel │ ← Lifts up
└──────────────┘       └──────────────┘
                          ↑ Shadow grows
```

**Table Row on Hover**:
```
Normal:                 Hover:
│ Palawan State Univ. │ → │ Palawan State Univ. │
                          ← Background: #F9FAFB
```

### Click States:

**File Input Trigger**:
```
1. Click "Import Excel" → 2. Opens File Picker → 3. Select File → 4. Upload
```

**Download Template**:
```
1. Click "Download Template" → 2. Generates CSV → 3. Downloads automatically
```

---

## 🎯 Example: Palawan State University Upload

### Before Upload:
```
┌─────────────────────────────────────┐
│  No programs found.                  │
│  📋                                  │
│  Import an Excel file or add a       │
│  program manually to get started.    │
└─────────────────────────────────────┘
Empty state with icon
```

### After Upload (3 programs):
```
┌────────────────────────────────────────────────────────────┐
│ School Name              │ Province │ Type │ Program       │
├────────────────────────────────────────────────────────────┤
│ Palawan State University │ Palawan  │ SUC  │ BS CS         │
│ Palawan State University │ Palawan  │ SUC  │ BS IT         │
│ Palawan State University │ Palawan  │ SUC  │ BS Education  │
└────────────────────────────────────────────────────────────┘
3 rows displayed with data
```

### With Filters Applied:
```
Filter: Province = "Palawan"
Filter: Institution Type = "SUC"
Search: "Computer"

Result:
┌────────────────────────────────────────────────────────────┐
│ School Name              │ Province │ Type │ Program       │
├────────────────────────────────────────────────────────────┤
│ Palawan State University │ Palawan  │ SUC  │ BS CS         │ ← Matched!
└────────────────────────────────────────────────────────────┘
1 row matches all filters
```

---

## 🚀 Quick Test Guide

### 5-Minute Test:

1. **Open Browser**: http://localhost:3000
2. **Click Sidebar**: "Programs"
3. **Download Template**: Click green button
4. **View Template**: Open downloaded CSV
5. **Import Excel**: Click purple button
6. **Select File**: Choose any .xlsx/.csv
7. **Watch Upload**: See "Uploading..." (2s)
8. **See Notification**: Green success message
9. **View Table**: 3 sample programs appear
10. **Test Filters**: Try Province/Type/School dropdowns
11. **Test Search**: Type "Computer" in search box
12. **View Badges**: See colored status indicators

---

## 💡 Tips

### For Users:
- 📥 Download template first para makita format
- 🎨 Color coding makes it easy to scan data
- 🔍 Use search para mabilis hanapin program
- 🎛️ Filters work together (combine them!)

### For Admins:
- ✅ Always check success notification
- 📊 Use filters to verify uploaded data
- 🔄 Re-upload kung may mali
- 📁 Keep original Excel files as backup

---

## 🎉 Result

Ang Programs page ay may **complete Excel upload system** na! 

**Try it now**: Go to http://localhost:3000 → Click "Programs" → Import Excel! 🚀
