const groupBy = function(xs, key = "group") {
  let grouped = (Array.isArray(xs)?xs:[])?.reduce(function(rv, x) {
    (rv[x[key !== ""?key:"__"]] = rv[x[key !== ""?key:"__"]] || []).push(x);
    return rv;
  }, {});
  return { keys: Object.keys(grouped), group: grouped }
};
export default groupBy