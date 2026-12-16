function multiplicationTable(number) {
 return Array.from({length:10}, (_,i) => number * (i+1));
}
module.exports = { multiplicationTable };
