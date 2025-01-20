import React from 'react';
import styled from 'styled-components';
import { formatPrice } from '../../utils/helpers';

function generateNumberArray(start, end) {
    if (typeof start !== 'number' || typeof end !== 'number' || start >= end) {
        // throw new Error('Invalid arguments. Start must be a number smaller than end.');
        return [0, 0]
    }

    const count = 100; // Total number of elements in the array
    const interval = Math.ceil((end - start) / count); // Calculate interval

    const result = [];
    for (let i = start; i <= end; i += interval) {
        result.push(i);
    }

    // Ensure the last number in the array is exactly 'end'
    if (result.length > 0 && result[result.length - 1] !== end) {
        result.push(end);
    }

    return result;
}

function useDebounce(callback, delay) {
    const timerRef = React.useRef(null);

    return (...args) => {
        clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => {
            callback(...args);
        }, delay);
    };
}

const RangeHelper = ({ maxPrice, minPrice, forwardChange, initialMax, initialMin }) => {
    const itself = React.useRef()
    React.useEffect(() => {
        !function () { "use strict"; var t = function (t) { this.input = null, this.inputDisplay = null, this.slider = null, this.sliderWidth = 0, this.sliderLeft = 0, this.pointerWidth = 0, this.pointerR = null, this.pointerL = null, this.activePointer = null, this.selected = null, this.scale = null, this.step = 0, this.tipL = null, this.tipR = null, this.timeout = null, this.valRange = !1, this.values = { start: null, end: null }, this.conf = { target: null, values: null, set: null, range: !1, width: null, scale: !0, labels: !0, tooltip: !0, step: null, disabled: !1, onChange: null }, this.cls = { container: "rs-container", background: "rs-bg", selected: "rs-selected", pointer: "rs-pointer", scale: "rs-scale", noscale: "rs-noscale", tip: "rs-tooltip" }; for (var i in this.conf) t.hasOwnProperty(i) && (this.conf[i] = t[i]); this.init() }; t.prototype.init = function () { return "object" == typeof this.conf.target ? this.input = this.conf.target : this.input = document.getElementById(this.conf.target.replace("#", "")), this.input ? (this.inputDisplay = getComputedStyle(this.input, null).display, this.input.style.display = "none", this.valRange = !(this.conf.values instanceof Array), !this.valRange || this.conf.values.hasOwnProperty("min") && this.conf.values.hasOwnProperty("max") ? this.createSlider() : console.log("Missing min or max value...")) : console.log("Cannot find target element...") }, t.prototype.createSlider = function () { return this.slider = i("div", this.cls.container), this.slider.innerHTML = '<div class="rs-bg"></div>', this.selected = i("div", this.cls.selected), this.pointerL = i("div", this.cls.pointer, ["dir", "left"]), this.scale = i("div", this.cls.scale), this.conf.tooltip && (this.tipL = i("div", this.cls.tip), this.tipR = i("div", this.cls.tip), this.pointerL.appendChild(this.tipL)), this.slider.appendChild(this.selected), this.slider.appendChild(this.scale), this.slider.appendChild(this.pointerL), this.conf.range && (this.pointerR = i("div", this.cls.pointer, ["dir", "right"]), this.conf.tooltip && this.pointerR.appendChild(this.tipR), this.slider.appendChild(this.pointerR)), this.input.parentNode.insertBefore(this.slider, this.input.nextSibling), this.conf.width && (this.slider.style.width = parseInt(this.conf.width) + "px"), this.sliderLeft = this.slider.getBoundingClientRect().left, this.sliderWidth = this.slider.clientWidth, this.pointerWidth = this.pointerL.clientWidth, this.conf.scale || this.slider.classList.add(this.cls.noscale), this.setInitialValues() }, t.prototype.setInitialValues = function () { if (this.disabled(this.conf.disabled), this.valRange && (this.conf.values = s(this.conf)), this.values.start = 0, this.values.end = this.conf.range ? this.conf.values.length - 1 : 0, this.conf.set && this.conf.set.length && n(this.conf)) { var t = this.conf.set; this.conf.range ? (this.values.start = this.conf.values.indexOf(t[0]), this.values.end = this.conf.set[1] ? this.conf.values.indexOf(t[1]) : null) : this.values.end = this.conf.values.indexOf(t[0]) } return this.createScale() }, t.prototype.createScale = function (t) { this.step = this.sliderWidth / (this.conf.values.length - 1); for (var e = 0, s = this.conf.values.length; e < s; e++) { var n = i("span"), l = i("ins"); n.appendChild(l), this.scale.appendChild(n), n.style.width = e === s - 1 ? 0 : this.step + "px", this.conf.labels ? l.innerHTML = this.conf.values[e] : 0 !== e && e !== s - 1 || (l.innerHTML = this.conf.values[e]), l.style.marginLeft = l.clientWidth / 2 * -1 + "px" } return this.addEvents() }, t.prototype.updateScale = function () { this.step = this.sliderWidth / (this.conf.values.length - 1); for (var t = this.slider.querySelectorAll("span"), i = 0, e = t.length; i < e; i++)t[i].style.width = this.step + "px"; return this.setValues() }, t.prototype.addEvents = function () { var t = this.slider.querySelectorAll("." + this.cls.pointer), i = this.slider.querySelectorAll("span"); e(document, "mousemove touchmove", this.move.bind(this)), e(document, "mouseup touchend touchcancel", this.drop.bind(this)); for (var s = 0, n = t.length; s < n; s++)e(t[s], "mousedown touchstart", this.drag.bind(this)); for (var s = 0, n = i.length; s < n; s++)e(i[s], "click", this.onClickPiece.bind(this)); return window.addEventListener("resize", this.onResize.bind(this)), this.setValues() }, t.prototype.drag = function (t) { if (t.preventDefault(), !this.conf.disabled) { var i = t.target.getAttribute("data-dir"); return "left" === i && (this.activePointer = this.pointerL), "right" === i && (this.activePointer = this.pointerR), this.slider.classList.add("sliding") } }, t.prototype.move = function (t) { if (this.activePointer && !this.conf.disabled) { var i = ("touchmove" === t.type ? t.touches[0].clientX : t.pageX) - this.sliderLeft - this.pointerWidth / 2; return (i = Math.round(i / this.step)) <= 0 && (i = 0), i > this.conf.values.length - 1 && (i = this.conf.values.length - 1), this.conf.range ? (this.activePointer === this.pointerL && (this.values.start = i), this.activePointer === this.pointerR && (this.values.end = i)) : this.values.end = i, this.setValues() } }, t.prototype.drop = function () { this.activePointer = null }, t.prototype.setValues = function (t, i) { var e = this.conf.range ? "start" : "end"; return t && this.conf.values.indexOf(t) > -1 && (this.values[e] = this.conf.values.indexOf(t)), i && this.conf.values.indexOf(i) > -1 && (this.values.end = this.conf.values.indexOf(i)), this.conf.range && this.values.start > this.values.end && (this.values.start = this.values.end), this.pointerL.style.left = this.values[e] * this.step - this.pointerWidth / 2 + "px", this.conf.range ? (this.conf.tooltip && (this.tipL.innerHTML = this.conf.values[this.values.start], this.tipR.innerHTML = this.conf.values[this.values.end]), this.input.value = this.conf.values[this.values.start] + "," + this.conf.values[this.values.end], this.pointerR.style.left = this.values.end * this.step - this.pointerWidth / 2 + "px") : (this.conf.tooltip && (this.tipL.innerHTML = this.conf.values[this.values.end]), this.input.value = this.conf.values[this.values.end]), this.values.end > this.conf.values.length - 1 && (this.values.end = this.conf.values.length - 1), this.values.start < 0 && (this.values.start = 0), this.selected.style.width = (this.values.end - this.values.start) * this.step + "px", this.selected.style.left = this.values.start * this.step + "px", this.onChange() }, t.prototype.onClickPiece = function (t) { if (!this.conf.disabled) { var i = Math.round((t.clientX - this.sliderLeft) / this.step); return i > this.conf.values.length - 1 && (i = this.conf.values.length - 1), i < 0 && (i = 0), this.conf.range && i - this.values.start <= this.values.end - i ? this.values.start = i : this.values.end = i, this.slider.classList.remove("sliding"), this.setValues() } }, t.prototype.onChange = function () { var t = this; this.timeout && clearTimeout(this.timeout), this.timeout = setTimeout(function () { if (t.conf.onChange && "function" == typeof t.conf.onChange) return t.conf.onChange(t.input.value) }, 500) }, t.prototype.onResize = function () { return this.sliderLeft = this.slider.getBoundingClientRect().left, this.sliderWidth = this.slider.clientWidth, this.updateScale() }, t.prototype.disabled = function (t) { this.conf.disabled = t, this.slider.classList[t ? "add" : "remove"]("disabled") }, t.prototype.getValue = function () { return this.input.value }, t.prototype.destroy = function () { this.input.style.display = this.inputDisplay, this.slider.remove() }; var i = function (t, i, e) { var s = document.createElement(t); return i && (s.className = i), e && 2 === e.length && s.setAttribute("data-" + e[0], e[1]), s }, e = function (t, i, e) { for (var s = i.split(" "), n = 0, l = s.length; n < l; n++)t.addEventListener(s[n], e) }, s = function (t) { var i = [], e = t.values.max - t.values.min; if (!t.step) return console.log("No step defined..."), [t.values.min, t.values.max]; for (var s = 0, n = e / t.step; s < n; s++)i.push(t.values.min + s * t.step); return i.indexOf(t.values.max) < 0 && i.push(t.values.max), i }, n = function (t) { return !t.set || t.set.length < 1 ? null : t.values.indexOf(t.set[0]) < 0 ? null : !t.range || !(t.set.length < 2 || t.values.indexOf(t.set[1]) < 0) || null }; window.rSlider = t }();
    }, [])
    React.useEffect(() => {
        const rangeArray = generateNumberArray(Number(minPrice), Number(maxPrice))
        var mySlider = new rSlider({
            target: '#price-range',
            values: rangeArray,
            range: true,
            tooltip: true,
            scale: false,
            labels: false,
            // set: [initialMin, initialMax]
        });
        mySlider.onChange = () => {
            const values = mySlider.getValue()
            debouncedChange(values)
            formatTiptexts()
        }
        formatTiptexts()
        formatScales()
        return () => {
            mySlider.destroy()
        }
    }, [maxPrice, minPrice])
    const debouncedChange = useDebounce((value) => {
        const [min, max] = value.split(',')
        forwardChange(Number(min), Number(max))
    }, 300)
    const formatScales = () => {
        if(!itself.current) return null
        const scaleTexts = [...itself.current.querySelectorAll('.rs-scale span')]
        const nodesToFormat = [scaleTexts[0], scaleTexts[scaleTexts.length - 1]]
        nodesToFormat.forEach(node => {
            if(!node) return null
            const number = node.firstChild.innerHTML
            const formatted = formatPrice(Number(number))
            node.firstChild.innerHTML = formatted
        })
    }
    const formatTiptexts = () => {
        if(!itself.current) return null
        const tipTexts = [...itself.current.querySelectorAll('.rs-pointer')]
        const nodesToFormat = [...tipTexts]
        nodesToFormat.forEach(node => {
            if(!node) return null
            const number = node.firstChild.innerHTML
            const formatted = formatPrice(Number(number))
            node.firstChild.innerHTML = formatted
        })
    }
    return (
        <Container ref={itself}>
            <input type="text" id="price-range" />
        </Container>
    );
};

export default RangeHelper;

const Container = styled.div`
    padding:15px;
.rs-container *{box-sizing:border-box;-webkit-touch-callout:none;-webkit-user-select:none;-khtml-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none}.rs-container{font-family:Arial,Helvetica,sans-serif;height:45px;position:relative}.rs-container .rs-bg,.rs-container .rs-selected{background-color:#eee;border:1px solid #ededed;height:10px;left:0;position:absolute;top:5px;width:100%;border-radius:3px}.rs-container .rs-selected{background-color:#00b3bc;border:1px solid #00969b;transition:all .2s linear;width:0}.rs-container.disabled .rs-selected{background-color:#ccc;border-color:#bbb}.rs-container .rs-pointer{background-color:#fff;border:1px solid #bbb;border-radius:4px;cursor:pointer;height:20px;left:-10px;position:absolute;top:0;transition:all .2s linear;width:30px;box-shadow:inset 0 0 1px #FFF,inset 0 1px 6px #ebebeb,1px 1px 4px rgba(0,0,0,.1)}.rs-container.disabled .rs-pointer{border-color:#ccc;cursor:default}.rs-container .rs-pointer::after,.rs-container .rs-pointer::before{content:'';position:absolute;width:1px;height:9px;background-color:#ddd;left:12px;top:5px}.rs-container .rs-pointer::after{left:auto;right:12px}.rs-container.sliding .rs-pointer,.rs-container.sliding .rs-selected{transition:none}.rs-container .rs-scale{left:0;position:absolute;top:5px;white-space:nowrap}.rs-container .rs-scale span{float:left;position:relative}.rs-container .rs-scale span::before{background-color:#ededed;content:"";height:8px;left:0;position:absolute;top:10px;width:1px}.rs-container.rs-noscale span::before{display:none}.rs-container.rs-noscale span:first-child::before,.rs-container.rs-noscale span:last-child::before{display:block}.rs-container .rs-scale span:last-child{margin-left:-1px;width:0}.rs-container .rs-scale span ins{color:#333;display:inline-block;font-size:12px;margin-top:20px;text-decoration:none}.rs-container.disabled .rs-scale span ins{color:#999}.rs-tooltip{color:#333;width:auto;min-width:60px;height:30px;background:#fff;border:1px solid #00969b;border-radius:3px;position:absolute;transform:translate(-50%,-35px);left:13px;text-align:center;font-size:13px;padding:6px 10px 0}.rs-container.disabled .rs-tooltip{border-color:#ccc;color:#999}
.rs-container{
    .rs-pointer{
        width:16px;
        height:16px;
        border-radius:100%;
        border:2px solid #ed3336 !important;
        &:before{
            display:none;
        }
        &:after{
            display:none;
        }
        .rs-tooltip{
            opacity:0;
            transition:0.3s ease;
            border:1px solid #ed3336 !important;
        }
        &:hover{
            .rs-tooltip{
                opacity:1;
            }
        }
    }
    .rs-scale{
        span{
            &:before{
                display:none !important;
            }
        }
    }
    .rs-bg,.rs-selected{
        height:7px;
    }
    .rs-selected{
        background:#ed3336 !important;
        border:none !important;
    }
}
`