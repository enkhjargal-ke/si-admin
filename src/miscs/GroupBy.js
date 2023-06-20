const groupBy = function(xs, key) {
  let grouped = xs.reduce(function(rv, x) {
    (rv[x[key]] = rv[x[key]] || []).push(x);
    return rv;
  }, {});
  return { keys: Object.keys(grouped), group: grouped }
};
export default groupBy