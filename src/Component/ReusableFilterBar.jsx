import { Box, Button, InputAdornment, Paper, Stack } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import RestartAltOutlinedIcon from "@mui/icons-material/RestartAltOutlined";
import ReusableInput from "./ReusableInput";
import CustomDropdown from "./CustomDropdown";

export default function ReusableFilterBar({
  search,
  onSearch,
  showSearch = true,
  searchPlaceholder = "Search records",
  showReset = false,
  onReset,
  status,
  onStatus,
  statusOptions = [],
  itemType = "",
  onItemType,
  item = "",
  onItem,
  ledgerType = "",
  onLedgerType,
  transactionType = "",
  onTransactionType,
  productName = "",
  onProductName,
  batchNumber = "",
  onBatchNumber,
  fromDate = "",
  onFromDate,
  toDate = "",
  onToDate,
}) {
  return (
    <Paper variant="outlined" sx={{ p: 2, mb: 2, borderRadius: 2 }}>
      <Stack direction={{ xs: "column", sm: "row" }} spacing={2} useFlexGap flexWrap="wrap" sx={{ alignItems: "center" }}>
        {showSearch && (
        <ReusableInput
          name="search"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder={searchPlaceholder}
          sx={{ width: { xs: "100%", sm: 360 }, flexShrink: 0 }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" />
                </InputAdornment>
              ),
            },
          }}
        />
        )}
        {statusOptions.length > 0 && (
          <Box sx={{ width: { xs: "100%", sm: 210 } }}>
            <CustomDropdown
              value={status}
              onChange={onStatus}
              placeholder="All statuses"
              options={[
                { label: "All statuses", value: "" },
                ...statusOptions.map((value) => ({ label: value, value })),
              ]}
            />
          </Box>
        )}
        {onItemType && (
          <Box sx={{ width: { xs: "100%", sm: 210 } }}>
            <CustomDropdown
              value={itemType}
              onChange={onItemType}
              placeholder="All item types"
              options={[
                { label: "All item types", value: "" },
                { label: "Material", value: "material" },
                { label: "Tool", value: "tool" },
                { label: "Machine", value: "machine" },
              ]}
            />
          </Box>
        )}
        {onItem && (
          <Box sx={{ width: { xs: "100%", sm: 210 } }}>
            <ReusableInput
              name="item"
              value={item}
              onChange={(event) => onItem(event.target.value)}
              placeholder="Master item ID"
            />
          </Box>
        )}
        {onLedgerType && (
          <Box sx={{ width: { xs: "100%", sm: 210 } }}>
            <CustomDropdown
              value={ledgerType}
              onChange={onLedgerType}
              placeholder="All ledger types"
              options={[
                { label: "All ledger types", value: "" },
                { label: "Credit", value: "credit" },
                { label: "Debit", value: "debit" },
              ]}
            />
          </Box>
        )}
        {onProductName && <Box sx={{ width: { xs: "100%", sm: 180 }, flexShrink: 0 }}><ReusableInput name="productName" value={productName} onChange={(event) => onProductName(event.target.value)} placeholder="Product name" /></Box>}
        {onBatchNumber && <Box sx={{ width: { xs: "100%", sm: 180 }, flexShrink: 0 }}><ReusableInput name="batchNumber" value={batchNumber} onChange={(event) => onBatchNumber(event.target.value)} placeholder="Batch number" /></Box>}
        {onFromDate && <Box sx={{ width: { xs: "100%", sm: 230 }, flexShrink: 0 }}><ReusableInput name="fromDate" type="date" value={fromDate} onChange={(event) => onFromDate(event.target.value)} placeholder="dd-mm-yyyy" /></Box>}
        {onToDate && <Box sx={{ width: { xs: "100%", sm: 230 }, flexShrink: 0 }}><ReusableInput name="toDate" type="date" value={toDate} onChange={(event) => onToDate(event.target.value)} placeholder="dd-mm-yyyy" /></Box>}
        {showReset && <Button variant="outlined" startIcon={<RestartAltOutlinedIcon />} onClick={onReset} sx={{ minHeight: 40, whiteSpace: "nowrap" }}>Reset filters</Button>}
        {onTransactionType && (
          <Box sx={{ width: { xs: "100%", sm: 210 } }}>
            <CustomDropdown
              value={transactionType}
              onChange={onTransactionType}
              placeholder="All transactions"
              options={[
                { label: "Payment transactions", value: "payment" },
                { label: "Product transactions", value: "transaction" },
              ]}
            />
          </Box>
        )}
      </Stack>
    </Paper>
  );
}
