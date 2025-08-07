"use strict";
const checkType = (value) => {
    if (typeof value === "string") {
        console.log(`${value.length} ký tự`);
    }
    else if (typeof value === "number") {
        if (value % 2 === 0) {
            console.log("Đây là số chẵn");
        }
        else {
            console.log("Đây là số lẻ");
        }
    }
    else {
        console.log("Ko đúng định dạng");
    }
};
checkType("demo123");
checkType(10);
