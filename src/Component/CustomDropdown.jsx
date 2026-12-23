import {
  Autocomplete,
  FormControl,
  FormHelperText,
  TextField,
  Typography,
  Box,
} from "@mui/material";

const getOptionValue = (option) => option?.value ?? option?.id ?? option?._id;
const getOptionLabel = (option) => option?.label ?? option?.name ?? "";

const CustomDropdown = ({
  label,
  value = "",
  options = [],
  onChange,
  onSearch,
  placeholder = "Select an option",
  fullWidth = true,
  disabled = false,
  error = false,
  helperText = "",
  size = "small",
  labelSx = {},
  required = false,
  name,
  multiple = false,
  sx = {},
}) => {
  return (
    <FormControl
      fullWidth={fullWidth}
      size={size}
      error={error}
      disabled={disabled}
      sx={{ display: "flex", gap: 0, ...sx }}
    >
       {label && (
        <Typography
          component="label"
          htmlFor={name}
          sx={{
            mb: 1,
            display: "block",
            fontSize: "14px",
            fontWeight: 500,
            color: "#374151",
            ...labelSx,
          }}
        >
          {label}
          {required && (
            <Box component="span" sx={{ color: "error.main", ml: 0.5 }}>
              *
            </Box>
          )}
        </Typography>
      )}

      <Autocomplete
        id={name}
        options={options}
        value={
          multiple
            ? options.filter((option) => value?.includes(getOptionValue(option)))
            : options.find((option) => getOptionValue(option) === value) || null
        }
        multiple={multiple}
        onChange={(_event, option) => onChange(multiple ? option.map(getOptionValue) : option ? getOptionValue(option) : "")}
        onInputChange={(_event, inputValue, reason) => {
          if (reason === "input" || reason === "clear") onSearch?.(inputValue);
        }}
        filterOptions={onSearch ? (items) => items : undefined}
        getOptionLabel={(option) => String(getOptionLabel(option))}
        isOptionEqualToValue={(option, selected) =>
          getOptionValue(option) === getOptionValue(selected)
        }
        disabled={disabled}
        fullWidth={fullWidth}
        size={size}
        autoHighlight
        noOptionsText="No matching options"
        renderInput={(params) => (
          <TextField
            {...params}
            name={name}
            placeholder={placeholder}
            error={error}
            inputProps={{
              ...params?.inputProps,
              autoComplete: "off",
            }}
          />
        )}
        renderTags={multiple ? (selected, getTagProps) => selected.map((option, index) => (
          <Box component="span" key={getOptionValue(option)} {...getTagProps({ index })} sx={{ mr: 0.5, px: 0.75, py: 0.25, border: "1px solid #CBD5E1", borderRadius: 1, fontSize: 12 }}>
            {getOptionLabel(option)}
          </Box>
        )) : undefined}
        sx={{
          "& .MuiOutlinedInput-root": {
            borderRadius: "var(--app-input-border-radius)",
            height: "38px !important ",
            paddingTop: "0",
            paddingBottom: "0",
            backgroundColor:"rgba(255,255,255,.76)",
            backdropFilter:"blur(8px)"
          },

          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: "#D1D5DB",
          },

          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: "#2563EB",
          },

          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: "#2563EB",
            borderWidth: 2,
          },

          "& .MuiInputBase-input": {
            padding: "7px 10px !important",
          },
        }}
      />

      {helperText && <FormHelperText>{helperText}</FormHelperText>}
    </FormControl>
  );
};

export default CustomDropdown;
