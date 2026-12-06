import { MenuItem, Stack, TextField } from "@mui/material"
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES, CATEGORIES_BY_TYPE } from "../constants/expenseCategories";
import { monthLabel } from "../utils/format";
const ALL_CATEGORIES = [...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES];
function FilterBar({ filters, onChange, months }) {
  const categories = filters.type ? CATEGORIES_BY_TYPE[filters.type] : ALL_CATEGORIES;
  return (
    <Stack direction={{ xs: "column", sm: "row" }} spacing={2} useFlexGap sx={{ flexWrap: "wrap", mb: 3 }}>
     <TextField
        select
        size="small"
        label="Month"
        value={filters.month}
        onChange={(e) => onChange({ ...filters, month: e.target.value })}
        sx={{ minWidth: 170 }}
      >
        <MenuItem value="">All months</MenuItem>
        {months.map((m) => (
          <MenuItem key={m} value={m}>
            {monthLabel(m)}
          </MenuItem>
        ))}
      </TextField>
     <TextField
        select
        size="small"
        label="Type"
        value={filters.type}
        onChange={(e) => onChange({ ...filters, type: e.target.value, category:"" })}
        sx={{ minWidth: 130 }}
      >
        <MenuItem value="">All types</MenuItem>
        <MenuItem value="expense">Expense</MenuItem>
        <MenuItem value="income">Income</MenuItem>
      </TextField>
     <TextField
      select
        size="small"
        label="Category"
        value={filters.category}
        onChange={(e) => onChange({ ...filters, category: e.target.value })}
        sx={{ minWidth: 170 }}
      >
      <MenuItem value="">All categories</MenuItem>
      {categories.map((c)=>(
        <MenuItem key={c} value={c}>
            {c}
        </MenuItem>
      ))}
    </TextField>
      <TextField
        size="small"
        label="Search"
        value={filters.search}
        onChange={(e) => onChange({ ...filters, search: e.target.value })}
        sx={{ flex: { sm: "1 1 200px" } }}
      />
    </Stack>
  );
}

export default FilterBar;