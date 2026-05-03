const formatCurrency = (num: string | number): string => {
  if (num === null || num === undefined || num === "") return "";

  const str = num.toString().replace(/[^0-9.]/g, "");
  const split = str.split(".");

  const integerPart = split[0].replace(/^0+(?!$)/, "");
  const remain = integerPart.length % 3;

  const head = integerPart.substring(0, remain);
  const thousands = integerPart.substring(remain).match(/\d{3}/gi);

  const body = thousands ? (remain ? "," : "") + thousands.join(",") : "";
  const decimal = split[1] !== undefined ? `.${split[1]}` : "";

  const currency = head + body + decimal;

  return currency ? `$ ${currency}` : "";
};
const unFormatCurrency = (val: string) => {
  if (!val) return 0;
  const clean = val.replace(/[^0-9.]/g, "");
  return Number(clean);
};
export { formatCurrency, unFormatCurrency };
