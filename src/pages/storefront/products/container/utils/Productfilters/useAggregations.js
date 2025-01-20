// import React from "react";
// import { siroContext } from "../../SiroProvider";
// import { Default, FilterContainer } from "./aggregationHelper";
// import { checkCategoryPath, clearUrlParams, parseUrlParams, updateURLParam } from "../../utils/helpers";
// // import RangeHelper from "./RangeHelper";
// import Link from "next/link";
// import { IoChevronForward } from "react-icons/io5";
// // import useAggregationBrands from "../ProductBrands/useAggregationBrands";
// import useSelectedFilters from "../../tools/SelectedFilters/useSelectedFilters";

// const useAggregations = (props, ref) => {
//     const wrapper = React.useRef();
//     const { translate, dictionary } = React.useContext(siroContext);
//     // const prevCat = React.useRef()
//     const [paramsState, setParamsState] = React.useState(null);
//     // const { options: { appearance } } = props;
//     const [aggregations, setAggregations] = React.useState(null);
//     const prevAggregations = React.useRef({});
//     // const renderBrands = useAggregationBrands(props, ref)
//     const renderSelectedFilters = useSelectedFilters(props)

//     React.useEffect(() => {
//         resetHeight();
//     }, [aggregations]);

//     React.useEffect(() => {
//         const callback = (passedData) => {
//             const found = Object.keys(passedData).find((key) => key === 'aggregations')
//             if (!found) return null
//             if (!passedData[found].value) return null
//             const emergingAggregation = JSON.parse(JSON.stringify(passedData[found].value));
//             if (!aggregations) {
//                 setAggregations(emergingAggregation)
//                 return prevAggregations.current = emergingAggregation
//             }
//             const existingAggregation = JSON.parse(JSON.stringify(aggregations))
//             if (emergingAggregation === existingAggregation) {
//                 console.info('Skipped duplicate aggregation')
//             } else {
//                 setAggregations(emergingAggregation)
//                 return prevAggregations.current = emergingAggregation
//             }
//         }
//         const ev = new CustomEvent('getProps', { detail: { callback } })
//         ref.current.dispatchEvent(ev)
//     }, [props.dataObjects])

//     const resetHeight = () => {
//         if (wrapper.current) {
//             const children = [...wrapper.current.querySelectorAll(".property")];
//             children.forEach((child) => {
//                 let totalHeight = 0;
//                 let totalCount = 0;
//                 const baseHeight = 30
//                 const values = [...child.querySelectorAll(".value")];
//                 values.forEach((v) => (totalHeight += v.offsetHeight));
//                 values.forEach((v) => (totalCount++))
//                 if (baseHeight > totalHeight) {
//                     child.style.setProperty("--val-height", baseHeight * totalCount + "px");
//                 } else {
//                     child.style.setProperty("--val-height", totalHeight + "px");
//                 }
//             });
//         }
//     };

//     React.useEffect(() => {
//         handleParamChange();
//         window.addEventListener("productParamChange", handleParamChange);
//         window.addEventListener("popstate", handleParamChange);
//         return () => {
//             window.removeEventListener("productParamChange", handleParamChange);
//             window.addEventListener("popstate", handleParamChange);
//         };
//     }, []);
//     const handleParamChange = () => {
//         const parsedParams = parseUrlParams();
//         setParamsState(parsedParams);
//     };

//     const isActive = ({ propKey, valueKey, catKey, type }) => {
//         if (!paramsState) return false;
//         if (type === "prop") {
//             const foundParam = Object.keys(paramsState).find((p) => p === propKey);
//             if (!foundParam) return false;
//             const paramValue = paramsState[foundParam];
//             if (!Array.isArray(paramValue)) return false;
//             const foundValue = paramValue.find((p) => p === valueKey);
//             if (!foundValue) return false;
//             return true;
//         } else if (type === "category") {
//             if (!paramsState.category) return false;
//             return paramsState.category === catKey;
//         }
//     };
//     const handleFilterClick = ({ propKey, valueKey, catKey, type, open }) => {
//         if (open) {
//             if (type === "prop") {
//                 updateURLParam(propKey, valueKey, "array", true);
//                 window.dispatchEvent(new CustomEvent("productParamChange"));
//             } else if (type === "category") {
//                 updateURLParam("category", catKey, null, true);
//                 window.dispatchEvent(new CustomEvent("productParamChange"));
//             }
//         } else {
//             if (type === "prop") {
//                 updateURLParam(propKey, valueKey, "array");
//                 window.dispatchEvent(new CustomEvent("productParamChange"));
//             } else if (type === "category") {
//                 updateURLParam("category", catKey);
//                 window.dispatchEvent(new CustomEvent("productParamChange"));
//             }
//         }
//     };
//     const handlePriceChange = (min, max) => {
//         updateURLParam("price[min]", min)
//         updateURLParam("price[max]", max)
//         window.dispatchEvent(new CustomEvent("productParamChange"));
//     }
//     const readProps = (proplist) => {
//         const docs = {};
//         proplist?.proplist.buckets.forEach((bucket) => {
//             const [fieldName, fieldValue] = bucket.key.split(">>");
//             if (!docs[fieldName]) docs[fieldName] = {};
//             docs[fieldName][fieldValue] = bucket.doc_count;
//         });
//         delete docs.volume
//         delete docs.hemjee
//         return docs;
//     };
//     const readCategories = (categoryData) => {
//         const docs = {};
//         //Depth0
//         if (!categoryData || !categoryData.children || !categoryData.children.depth0) return docs;
//         if (!categoryData.children.depth0.children || !categoryData.children.depth0.children.buckets) return docs;
//         if (!categoryData.children.depth0.children.buckets.length) return docs;
//         const depth0Docs = categoryData.children.depth0.children.buckets;
//         depth0Docs.forEach((d) => (docs[d.key] = { doc_count: d.doc_count, depth: 0 }));

//         //Depth1
//         if (!categoryData.children.depth1) return docs;
//         if (!categoryData.children.depth1.children || !categoryData.children.depth1.children.buckets) return docs;
//         if (!categoryData.children.depth1.children.buckets.length) return docs;
//         const depth1Docs = categoryData.children.depth1.children.buckets;
//         depth1Docs.forEach((d) => {
//             const [parentKey, thisKey] = d.key.split("/");
//             if (docs[parentKey]) {
//                 if (!docs[parentKey].children) docs[parentKey].children = {};
//                 docs[parentKey].children[d.key] = { doc_count: d.doc_count, depth: 1 };
//             }
//         });

//         //Depth2
//         if (!categoryData.children.depth2) return docs;
//         if (!categoryData.children.depth2.children || !categoryData.children.depth2.children.buckets) return docs;
//         if (!categoryData.children.depth2.children.buckets.length) return docs;
//         const depth2Docs = categoryData.children.depth2.children.buckets;
//         depth2Docs.forEach((d) => {
//             const [grandKey, parentKey, thisKey] = d.key.split("/");
//             if (docs[grandKey]) {
//                 if (docs[grandKey].children) {
//                     if (docs[grandKey].children[grandKey + '/' + parentKey]) {
//                         if (!docs[grandKey].children[grandKey + '/' + parentKey].children) docs[grandKey].children[grandKey + '/' + parentKey].children = {};
//                         docs[grandKey].children[grandKey + '/' + parentKey].children[d.key] = { doc_count: d.doc_count, depth: 2 };
//                     }
//                 }
//             }
//         });
//         return docs;
//     };
//     const properties = readProps(aggregations?.proplist);
//     const categories = readCategories(aggregations?.categories);
//     const renderCat = (catArg) => (
//         Object.keys(catArg).map((catKey, i) => {
//             const p = "parentElement";
//             const catOpen = checkCategoryPath()?.includes(catKey)
//             // const catOpen = 'hoisting-machinery/truck-crane/grandchild-1'.includes(catKey)
//             return (
//                 <div className="category" data-same={catOpen} data-depth={catArg[catKey].depth} key={catKey}>
//                     <Link href={'/category/' + catKey}>
//                         <div className="header">
//                             <div className="toggle"><IoChevronForward /></div>
//                             <div className="caption">{translate({ catKey, type: "category" })}</div>
//                             <div className="count">{catArg[catKey].doc_count}</div>
//                         </div>
//                     </Link>
//                     <div className="child-wrap">{renderCat(catArg[catKey]?.children ?? {})}</div>
//                 </div>
//             );
//         })
//     )
//     return (
//         <FilterContainer data-loading data-skeleton ref={wrapper}>
//             <div className="mobile-filter-header">
//                 <div className="header-caption">Шүүлтүүр</div>
//                 {renderSelectedFilters}
//             </div>
//             {aggregations ? renderCat(categories) : null}
//             {/* {aggregations?.max_price && aggregations?.min_price && (
//                 <RangeHelper
//                     forwardChange={handlePriceChange}
//                     maxPrice={aggregations.max_price.max_price.value}
//                     minPrice={aggregations.min_price.min_price.value}
//                     initialMax={parseUrlParams()['price[max]'] ? Number(parseUrlParams()['price[max]']) : null}
//                     initialMin={parseUrlParams()['price[min]'] ? Number(parseUrlParams()['price[min]']) : null}
//                 />
//             )} */}
//             {aggregations
//                 ? Object.keys(properties).map((propKey, i) => {
//                     const p = "parentElement";
//                     return (
//                         <div className="property" open key={propKey}>
//                             <div className="header" onClick={(e) => e.target[p].toggleAttribute("open")}>
//                                 <div className="caption">{translate({ propKey })}</div>
//                                 <div className="toggle">
//                                     <Default.Minus open />
//                                     <Default.Plus />
//                                 </div>
//                             </div>
//                             <div className="values">
//                                 {Object.keys(properties[propKey]).map((valueKey) => {
//                                     const propOpen = isActive({ propKey, valueKey, type: "prop" });
//                                     return (
//                                         <div className="value" key={propKey + valueKey}>
//                                             <div
//                                                 className="left"
//                                                 onClick={() => handleFilterClick({ open: propOpen, propKey, valueKey, type: "prop" })}
//                                                 open={propOpen}
//                                             >
//                                                 <Default.Unchecked />
//                                                 <Default.Checked open />
//                                                 <div className="name">{translate({ propKey, valueKey })}</div>
//                                             </div>
//                                             <div className="right">{properties[propKey][valueKey]}</div>
//                                         </div>
//                                     );
//                                 })}
//                             </div>
//                         </div>
//                     );
//                 })
//                 : null}
//             <div className="mobile-close">
//                 <button className="clear" onClick={() => {
//                     clearUrlParams()
//                     window.dispatchEvent(new CustomEvent("productParamChange"));
//                 }}>Цэвэрлэх <span>{Object.keys(parseUrlParams() ?? {}).length}</span></button>
//                 <button className="done" onClick={() => {
//                     if(ref.current) {
//                         ref.current.style.display = "none"
//                     }
//                 }}>Болсон</button>
//             </div>
//         </FilterContainer>
//     );
// };

// export default useAggregations;
