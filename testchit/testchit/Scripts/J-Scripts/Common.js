var MsgTitle = "CloudPos-KassaPOS"
var GridEnterMode = false;
var testing = false;
var loginusername = "sa";
var ScWidth = percentage(screen.width, 40);
var ScHeight = percentage(screen.height, 17);
var ScWidth1 = percentage(screen.width, 25);
var ScHeight1 = percentage(screen.height, 10);
var SearchGroupName = ""
var SearchGroupText = "";
var menulist = localStorage.getItem("menulistload");
$('#sidebar-menu').append(menulist);


function sidemenustop() {


    $('body').addClass('mini-sidebar');
    $(this).removeClass('active');
    $('.subdrop + ul');
    localStorage.removeItem('screenModeNightTokenState', 'night');
    setTimeout(function () {
        $("body").addClass("mini-sidebar");
        $(".header-left").removeClass("active");
    }, 100);





}

function company() {
    if (localStorage.getItem("priv") == "Admin") {
        window.location.href = "/Companysetting";
    }
    else {
        MsgBox("Access Denied !!!.Admin Only Allowed.")
    }
}

function Setting() {

    if (localStorage.getItem("priv") == "Admin") {
        window.location.href = "/Mainsetting";
    }
    else {
        MsgBox("Access Denied !!!.Admin Only Allowed.")
    }
}

function MsgBoxYesNo(msg) {
    var defer = $.Deferred();
    return Swal.fire({
        title: MsgTitle,
        text: msg,
        type: "warning",
        showCancelButton: !0,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes",
        confirmButtonClass: "btn btn-primary",
        cancelButtonClass: "btn btn-danger ml-1",
        buttonsStyling: !1,


    })


}

function MsgBoxYesNozindex(msg, zindex) {
    var defer = $.Deferred();
    return Swal.fire({
        title: MsgTitle,
        text: msg,
        type: "warning",
        showCancelButton: !0,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes",
        confirmButtonClass: "btn btn-primary",
        cancelButtonClass: "btn btn-danger ml-1",
        buttonsStyling: !1,




    })


}

function MsgBoxPrintView(msg) {
    var defer = $.Deferred();
    return Swal.fire({
        title: MsgTitle,
        text: msg,
        type: "warning",
        showCancelButton: !0,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes",
        confirmButtonText: "Print",
        confirmButtonClass: "btn btn-primary",
        confirmButtonClass: "btn btn-primary",
        cancelButtonClass: "btn btn-danger ml-1",
        buttonsStyling: !1,
    })


}

function Unitwindow(show) {
    var $this = $(this);

    var width = $this.width();
    var height = $this.height();
    let centerX = (width - 300) / 2;
    let centerY = (height - 500) / 2;
    if (show == 1) {
        $("#btnsave").jqxButton({ width: 100, height: 40, value: "Save", textPosition: "left" });
        $("#btndelete").jqxButton({ width: 100, height: 40, value: "Delete", textPosition: "left" });
    }
    $("#unitwindow").jqxWindow({
        position: { x: centerX, y: centerY },
        showCollapseButton: false, maxHeight: 700, maxWidth: 1000, minHeight: 50, minWidth: 200, height: 400, width: 410, resizable: false, keyboardCloseKey: 0,
        initContent: function () {

        }
    });


}
function MsgBoxYesNo1(msg) {

    Swal.fire({
        title: MsgTitle,
        text: msg,
        type: "warning",
        showCancelButton: !0,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes",
        confirmButtonClass: "btn btn-primary",
        cancelButtonClass: "btn btn-danger ml-1",
        buttonsStyling: !1,
    }).then(function (t) {
        t.value
            ? Swal.fire({
                type: "success",
                title: MsgTitle,
                text: "",
                confirmButtonClass: "btn btn-success",
            })
            : t.dismiss === Swal.DismissReason.cancel

    });


}

function MsgBox(msg, callback) {
    //setTimeout(function () {

    //}, 1);

    return Swal.fire({
        title: MsgTitle,
        text: msg,
        zIndex: 80,
        allowOutsideClick: !0,
        confirmButtonClass: "btn btn-primary",
        buttonsStyling: !1,
    })

}
function percentage(value, per) {
    return Math.round(value * (per / 100));
}
function addrow(grid) {
    var generaterow1 = function (i) {
        var row = {};
        return row;
    }
    var datarow = generaterow1();
    $(grid).jqxGrid('addrow', null, datarow);
}
function NotificationSuccess(messge) {
    setTimeout(function () {
        var t, o = "rtl" === $("html").attr("data-textdirection")
        toastr.success(messge, "Success", { closeButton: !0, tapToDismiss: !1, progressBar: !0, rtl: o })
    }, 1);

}

function F5ViewWindow1(window) {
    var $this = $(this);

    var width = $this.width();
    var height = $this.height();
    let centerX = (width - 800) / 2;
    let centerY = (height - 650) / 2;

    // var offset = gridcashier.offset();
    $(window).jqxWindow({
        position: { x: centerX, y: centerY },
        showCollapseButton: false, maxHeight: 700, maxWidth: 1000, minHeight: 200, minWidth: 200, height: 650, width: 800, isModal: true, keyboardCloseKey: 0, resizable: false,
        initContent: function () {

        }
    });
    $(window).jqxWindow('Open');

}
function F5ViewWindow(window) {
    var $this = $(this);

    var width = $this.width();
    var height = $this.height();
    let centerX = (width - 800) / 2;
    let centerY = (height - 650) / 2;

    // var offset = gridcashier.offset();
    $(window).jqxWindow({
        position: { x: centerX, y: centerY },
        showCollapseButton: false, maxHeight: 700, maxWidth: 1000, minHeight: 200, minWidth: 200, height: 650, width: 800, isModal: true, keyboardCloseKey: 0, resizable: false,
        initContent: function () {

        }
    });
    $(window).jqxWindow({ zIndex: 50 });
    $(window).jqxWindow('Open');

}

function NotificationWarning(messge) {
    setTimeout(function () {
        var t, o = "rtl" === $("html").attr("data-textdirection")
        toastr.warning(messge, { closeButton: !0, tapToDismiss: !1, rtl: o })
    }, 1);
}

function NotificationError(messge) {
    setTimeout(function () {
        var t, o = "rtl" === $("html").attr("data-textdirection")
        toastr.error(messge, "Error!", { closeButton: !0, tapToDismiss: !1, rtl: o })
    }, 1);
}

function NotificationInfo(messge) {
    setTimeout(function () {
        var t, o = "rtl" === $("html").attr("data-textdirection")
        toastr.info(messge, "Information", { closeButton: !0, tapToDismiss: !1, rtl: o })
    }, 1);
}
function NullToString(str) {
    return !str || 0 === str.length ? '' : str;
}
function jsondatesystem(date) {
    var myDate = new Date(date.match(/\d+/)[0] * 1);
    return $.jqx.dataFormat.formatdate(myDate, 'MM/dd/yyyy');
}
function jsondate(date) {
    var myDate = new Date(date.match(/\d+/)[0] * 1);
    return $.jqx.dataFormat.formatdate(myDate, 'dd/MM/yyyy');
}
function jsondatetime(date) {
    var myDate = new Date(date.match(/\d+/)[0] * 1);
    return $.jqx.dataFormat.formatdate(myDate, 'dd/MM/yyyy hh:mm:ss');
}
function AllowStock(itemid, Qty, type) {

    if (AllowNegativeStock == false) {

        var currentstock = 0;
        var objlist1 = ServiceCallById("/Master/Currentstock", '{"Id":' + itemid + '}');
        if (objlist1 != null)
            if (objlist1.length != 0) {
                currentstock = objlist1.data;
            }
        var NowQty = ValNum(Qty);
        if (type == 1) {
            NowQty = ValNum(currentstock) + ValNum(NowQty);
        }
        else {
            NowQty = ValNum(currentstock) - ValNum(NowQty);
        }
        if (ValNum(NowQty) >= 0) {
            return true;
        }
        else {
            MsgBox("Negative Stock Not Allowed!!!");

            return false;
        }

    }
    else {
        return true;
    }

}
function AllowStockAllDelete(datalist, itemid, Qty, RealQty, Stockqty, type, NStock) {
    if (AllowNegativeStock == false) {

        var result = [];
        datalist.reduce(function (res, value) {
            if (!res[value[itemid]]) {
                res[value[itemid]] = { [itemid]: value[itemid], [Qty]: 0, [RealQty]: 0, [Stockqty]: 0, [NStock]: 0 };
                result.push(res[value[itemid]])
            }
            res[value[itemid]][Qty] = ValNum(res[value[itemid]][Qty]) + ValNum(value[Qty]);
            res[value[itemid]][Stockqty] = ValNum(value[Stockqty]);
            res[value[itemid]][NStock] = ValNum(value[NStock]);
            res[value[itemid]][RealQty] = ValNum(res[value[itemid]][RealQty]) + ValNum(value[RealQty]);

            return res;
        }, {});

        for (var i = 0; i < result.length; i++) {
            if (ValNum(result[i][itemid]) != 0) {
                var NowQty = ValNum(result[i][RealQty]);
                if (ValNum(result[i][NStock]) == 0) {
                    var stock = ValNum(result[i][Stockqty]);

                    if (type == 1) {
                        NowQty = ValNum(stock) + ValNum(NowQty);
                    }
                    else {
                        NowQty = ValNum(stock) - ValNum(NowQty);
                    }
                    if (ValNum(NowQty) >= 0) {

                    }
                    else {
                        MsgBox("Negative Stock Not Allowed!!!");
                        StockIndex = findcolumnindex(datalist, result[i][itemid], itemid)
                        return false;
                    }
                }
            }
            return true;
        }
    }
    else {
        return true;
    }
}
function AllowStockAllSale(datalist, itemid, Qty, RealQty, Stockqty, NStock) {
    if (AllowNegativeStock == "false") {

        var result = [];
        datalist.reduce(function (res, value) {
            if (!res[value[itemid]]) {
                res[value[itemid]] = { [itemid]: value[itemid], [Qty]: 0, [RealQty]: 0, [Stockqty]: 0, [NStock]: 0 };
                result.push(res[value[itemid]])
            }
            res[value[itemid]][Qty] = ValNum(res[value[itemid]][Qty]) + ValNum(value[Qty]);
            res[value[itemid]][Stockqty] = ValNum(value[Stockqty]);
            res[value[itemid]][NStock] = ValNum(value[NStock]);
            res[value[itemid]][RealQty] = ValNum(res[value[itemid]][RealQty]) + ValNum(value[RealQty]);

            return res;
        }, {});

        for (var i = 0; i < result.length; i++) {
            var NowQty = 0;
            if (ValNum(result[i][NStock]) == 0) {
                var stock = ValNum(result[i][Stockqty]);
                if (ValNum(result[i][RealQty]) != 0) {
                    NowQty = ValNum(result[i][RealQty]) - ValNum(result[i][Qty]);
                }
                else {
                    NowQty = result[i][Qty];
                }
                if (ValNum(result[i][RealQty]) == 0) {
                    NowQty = ValNum(stock) - ValNum(NowQty);
                }
                else {
                    NowQty = ValNum(stock) + ValNum(NowQty);
                }
                if (ValNum(NowQty) >= 0) {

                }
                else {
                    MsgBox("Negative Stock Not Allowed!!!");
                    StockIndex = findcolumnindex(datalist, result[i][itemid], itemid)
                    return false;
                }
            }
        }
        return true;
    }
    else {
        return true;
    }
}
function AllowStockAllPurchase(datalist, itemid, Qty, RealQty, Stockqty, NStock) {
    if (AllowNegativeStock == "false") {

        var result = [];
        datalist.reduce(function (res, value) {
            if (!res[value[itemid]]) {
                res[value[itemid]] = { [itemid]: value[itemid], [Qty]: 0, [RealQty]: 0, [Stockqty]: 0, [NStock]: 0 };
                result.push(res[value[itemid]])
            }
            res[value[itemid]][Qty] = ValNum(res[value[itemid]][Qty]) + ValNum(value[Qty]);
            res[value[itemid]][Stockqty] = ValNum(value[Stockqty]);
            res[value[itemid]][NStock] = ValNum(value[NStock]);
            res[value[itemid]][RealQty] = ValNum(res[value[itemid]][RealQty]) + ValNum(value[RealQty]);

            return res;
        }, {});

        for (var i = 0; i < result.length; i++) {
            var NowQty = 0;
            if (ValNum(result[i][NStock]) == 0) {
                var stock = ValNum(result[i][Stockqty]);
                if (ValNum(result[i][RealQty]) != 0) {
                    NowQty = ValNum(result[i][RealQty]) - ValNum(result[i][Qty]);
                }
                else {
                    NowQty = result[i][Qty];
                }
                if (ValNum(result[i][RealQty]) == 0) {
                    NowQty = ValNum(stock) + ValNum(NowQty);
                }
                else {
                    NowQty = ValNum(stock) - ValNum(NowQty);
                }
                if (ValNum(NowQty) >= 0) {

                }
                else {
                    MsgBox("Negative Stock Not Allowed!!!");
                    StockIndex = findcolumnindex(datalist, result[i][itemid], itemid)
                    return false;
                }
            }
        }
        return true;
    }
    else {
        return true;
    }
}
function CheckDuplicate(grid, columnname, Columnmsg) {
    var gridrows = $(grid).jqxGrid('getrows');
    var index = 0;
    var flag = true;
    var column = [];
    for (var i = 0; i < gridrows.length; i++) {
        column.push(gridrows[i][columnname]);
    }
    var item_list = column;
    var unique_list = [];
    var duplicate_list = [];

    function check_insert_unique(item) {
        if (unique_list.includes(item)) {
            MsgBox(Columnmsg + " " + item + " Already Exists !");
            $(grid).jqxGrid('selectcell', index, columnname);
            $(grid).jqxGrid('focus');
            flag = false;
        } else {
            if (unique_list.indexOf(item) == -1) {
                unique_list.push(item)
            }
        }
    }

    for (let i = 0; i < item_list.length; i++) {
        if (flag == true) {
            index = i;
            check_insert_unique(item_list[i]);
        }
        else {
            return false;
        }
    }
    if (flag == true) {
        return true;
    }
    else {
        return false;
    }

}


function GirdColumns(grid) {
    var objlist = $(grid).jqxGrid('getrows');
    tempgridcolumns = Object.getOwnPropertyNames(objlist[0]);
    var index = tempgridcolumns.indexOf("boundindex");
    if (index > -1) {
        tempgridcolumns.splice(index, 1);
    }
    index = tempgridcolumns.indexOf("uid");
    if (index > -1) {
        tempgridcolumns.splice(index, 1);
    }
    index = tempgridcolumns.indexOf("uniqueid");
    if (index > -1) {
        tempgridcolumns.splice(index, 1);
    }
    index = tempgridcolumns.indexOf("visibleindex");
    if (index > -1) {
        tempgridcolumns.splice(index, 1);
    }
    index = tempgridcolumns.indexOf("EditMode");
    if (index > -1) {
        tempgridcolumns.splice(index, 1);
    }
    return tempgridcolumns;
}
function ValNum(value) {
    if (value == null) {
        value = 0;
    }
    if (value == "") {
        value = 0;
    }
    if (isNaN(value) === true) {
        return 0;
    }
    else {
        return parseFloat(value);
    }
}

function dateformatIN(date) {
    var dd = date.getDate();
    var mm = date.getMonth() + 1; //January is 0!
    var yyyy = date.getFullYear();
    if (dd < 10) {
        dd = '0' + dd;
    }
    if (mm < 10) {
        mm = '0' + mm;
    }
    var cdate = dd + '/' + mm + '/' + yyyy;
    return cdate;
}
function dateformat(date) {
    var parts = date.split('/');

    var datearray = date.split("/");
    return (datearray[1] + '/' + datearray[0] + '/' + datearray[2]);

}

function AddDays(date, days) {
    var cdate = new Date(date);
    cdate = cdate.setDate(cdate.getDate() + days);
    return new Date(cdate);

}

function roundoff1(num) {
    if (num < 0) {
        num = num * (-1);
        var data = (+(Math.round(num + "e+6") + "e-6")).toFixed(2);
        return (data * (-1));
    }
    else {
        return (+(Math.round(num + "e+6") + "e-6")).toFixed(6);
    }
}
function roundoff3(num) {
    if (num < 0) {
        num = num * (-1);
        var data = (+(Math.round(num + "e+3") + "e-3")).toFixed(3);
        return (data * (-1));
    }
    else {
        return (+(Math.round(num + "e+3") + "e-3")).toFixed(3);
    }
}
function roundoff(num) {
    if (num < 0) {
        num = num * (-1);
        var data = (+(Math.round(num + "e+2") + "e-2")).toFixed(2);
        return (data * (-1));
    }
    else {
        return (+(Math.round(num + "e+2") + "e-2")).toFixed(2);
    }
}
function Keypress09(key) {
    if (key == "0" ||
        key == "1" || key == "2" ||
        key == "3" || key == "4" ||
        key == "5" || key == "6" ||
        key == "7" || key == "8" ||
        key == "9") {
        return true;
    }
    else {
        return false;
    }
}

function Keypress09N(key, value) {
    if (key == "0" || key == "-" ||
        key == "1" || key == "2" ||
        key == "3" || key == "4" ||
        key == "5" || key == "6" ||
        key == "7" || key == "8" ||
        key == "9") {
        if ((value.toString().startsWith("-")) == true && key == "-") {

            return false;
        }
        else {

            if (value.toString().length == 0 && key == "-") {
                return true;
            }
            else {
                if (key == "-") {
                    return false;
                }
                else {
                    return true;
                }
            }
        }
    }
    else {
        return false;
    }
}
$(document).on("keyup", 'input[type="textbox"]', function () {
    var length = $(this).val.length;
    if (length != 0) {
        $(this).val($(this).val().replace(/[a-z]/g, function (letter) {
            return letter.toUpperCase();
        }));

    }
});

$(document).on("keyup", '.jqx-combobox-input', function () {
    var length = $(this).val.length;
    if (length != 0) {
        $(this).val($(this).val().replace(/[a-z]/g, function (letter) {
            return letter.toUpperCase();
        }));

    }
});

$(document).on("keyup", '.jqx-input-widget', function () {
    var length = $(this).val.length;
    if (length != 0) {
        $(this).val($(this).val().replace(/[a-z]/g, function (letter) {
            return letter.toUpperCase();
        }));

    }
});
function AutoScrollPage(grid, rowidnew) {
    var pagesize = $(grid).jqxGrid('getdatainformation').paginginformation.pagesize;
    var reminder = rowidnew % pagesize;
    var top = (reminder * 25);
    var height = $(grid).jqxGrid('height') / 2;
    //  $(grid).jqxGrid('refresh');
    top = top - height;

    /* setTimeout(function () { $(grid).jqxGrid('scrolloffset', top, 0); }, 25);*/
    setTimeout(function () { $(grid).jqxGrid('scrolloffset', top, 120); }, 25);


}
function AutoScrollH(grid, widthcolumns, column) {
    var widthnew = 0;
    if (widthcolumns.length != null) {
        if (widthcolumns.length != 0) {
            var index = findcolumnindex(widthcolumns, column, "datafield");

            if (index != null) {
                if (index != 0) {
                    index = index - 1;
                    for (var i = index; i > 0; i--) {
                        widthnew = widthnew + widthcolumns[i].width;
                    }
                    //   widthnew = widthnew;
                    var position = $(grid).jqxGrid('scrollposition');
                    var top = position.top;
                    setTimeout(function () { $(grid).jqxGrid('scrolloffset', top, widthnew); }, 10);
                }
            }

        }
    }
}
var Request_Controller = function (Request_Name = '', Reactivate_Timeout = 60000) {
    var a = this;
    a.Start_Request = function () {
        if (window.Requests == undefined) {
            window.Requests = {};
        }
        window.Requests[Request_Name] = { 'Status': 1, 'Time': + new Date() };
    }

    a.End_Request = function () {
        if (window.Requests == undefined) {
            window.Requests = [];
        }
        window.Requests[Request_Name] = undefined;
    }

    a.Is_Request_Running = function () {
        if (window.Requests == undefined || window.Requests[Request_Name] == undefined) {
            return 0;
        } else {
            var Time = + new Date();
            // Reactivate the request flag if server take more than 10 sec to respond
            if (window.Requests[Request_Name]['Time'] < (Time - Reactivate_Timeout)) {
                return 0;
            } else {
                return 1
            }
        }
    }
}

function KeypressAmountN(key, value) {
    if (key == "0" || key == "." ||
        key == "1" || key == "2" ||
        key == "3" || key == "4" ||
        key == "5" || key == "6" ||
        key == "7" || key == "8" || key == "-" ||
        key == "9") {
        if (value.split(".").length >= 2 && key == ".") {

            return false;
        }
        else {

            if ((value.toString().startsWith("-")) == true && key == "-") {

                try {
                    if (value.substring(1, value.length - 4).Equals(".")) {
                        return true;
                    }
                    else {
                        return false;
                    }
                }
                catch (err) {
                    return false;
                }

            }
            else {

                if (value.toString().length == 0 && key == "-") {
                    return true;
                }
                else {
                    if (key == "-") {
                        try {
                            if (value.substring(1, value.length - 4).Equals(".")) {
                                return true;
                            }
                            else {
                                return false;
                            }
                        }
                        catch (err) {
                            return false;
                        }
                    }
                    else {
                        return true;
                    }
                }


            }

        }
    }
    else {
        return false;
    }
}

function KeypressAmount(key, value) {
    if (key == "0" || key == "." ||
        key == "1" || key == "2" ||
        key == "3" || key == "4" ||
        key == "5" || key == "6" ||
        key == "7" || key == "8" ||
        key == "9") {
        var temp = value.toString().split(".");
        if (value.toString().split(".").length >= 2 && key == ".") {

            return false;
        }
        else {
            return true;
        }
    }
    else {
        return false;
    }
}


function GirdFocusNextCell(grid, rowindex, columnindex, cloumnname, rowcount, AmountColumn, tempgirdfocuscolumns, widthcolumns) {

    var index = findcolumnindex(tempgirdfocuscolumns, cloumnname, "column");
    if (tempgirdfocuscolumns.length - 1 == index) {
        if (rowcount - 1 == rowindex) {
            if (ValNum($(grid).jqxGrid('getcellvalue', rowindex, AmountColumn)) != 0) {

                addrow(grid);
                setTimeout(function () {
                    $(grid).jqxGrid('endrowedit', rowindex, false);
                    if (tempgirdfocuscolumns[1].focus == 1) {
                        $(grid).jqxGrid('selectcell', rowcount, tempgirdfocuscolumns[1].column);
                    }
                    else {
                        $(grid).jqxGrid('selectcell', rowcount, tempgirdfocuscolumns[2].column);
                    }
                    $(grid).jqxGrid('focus');
                }, 50);


                return;
            }
            else {
                MsgBox("Amount Column is Zero.Please Check It !!!.");
                return;
            }
        }
        else {
            setTimeout(function () {
                $(grid).jqxGrid('endrowedit', rowindex, false);
                $(grid).jqxGrid('selectcell', rowcount - 1, tempgirdfocuscolumns[1].column);
                $(grid).jqxGrid('focus');
            }, 50);


            return;
        }
    }
    else {
        var c1 = index + 1;
        for (var i = c1; i <= tempgirdfocuscolumns.length; i++) {
            var focus = tempgirdfocuscolumns[c1].focus;
            var temp = tempgirdfocuscolumns[c1].column;
            var flag = false;
            if (temp != null) {
                if (temp.endsWith("combo") == true) {
                    c1 = c1 + 1;
                    flag = true;
                }
            }
            if (flag == false) {
                if (tempgirdfocuscolumns.length - 1 == c1) {

                    if (focus == 1) {
                        AutoScrollH(grid, widthcolumns, tempgirdfocuscolumns[c1].column);
                        $(grid).jqxGrid('selectcell', rowindex, tempgirdfocuscolumns[c1].column);
                        $(grid).jqxGrid('focus');
                        return;
                    }
                    else {
                        if (rowcount - 1 == rowindex) {
                            if (ValNum($(grid).jqxGrid('getcellvalue', rowindex, AmountColumn)) != 0) {
                                addrow(grid);
                                setTimeout(function () {
                                    $(grid).jqxGrid('endrowedit', rowindex, false);
                                    if (tempgirdfocuscolumns[1].focus == 1) {
                                        $(grid).jqxGrid('selectcell', rowcount, tempgirdfocuscolumns[1].column);
                                    }
                                    else {
                                        $(grid).jqxGrid('selectcell', rowcount, tempgirdfocuscolumns[2].column);
                                    }
                                    $(grid).jqxGrid('focus');
                                }, 50);


                                return;
                            }
                            else {
                                MsgBox("Amount Column is Zero.Please Check It !!!.");
                                return;
                            }
                        }
                        else {
                            setTimeout(function () {
                                $(grid).jqxGrid('endrowedit', rowindex, false);
                                $(grid).jqxGrid('selectcell', rowcount - 1, tempgirdfocuscolumns[1].column);
                                $(grid).jqxGrid('focus');
                            }, 50);

                            return;
                        }
                    }
                }
                else {
                    if (focus == 0) {
                        c1 = c1 + 1;
                    }
                    else {
                        AutoScrollH(grid, widthcolumns, tempgirdfocuscolumns[c1].column);
                        $(grid).jqxGrid('selectcell', rowindex, tempgirdfocuscolumns[c1].column);
                        $(grid).jqxGrid('focus');
                        return;
                    }
                }
            }
        }

    }

}

function DeleteRow(grid, rowindex, columnindex, cloumnname, rowcount, msgstatus) {
    if (msgstatus == 1) {


        var str = "Do you Want to Delete Row?";

        MsgBoxYesNo(str).then(function (reply) {
            if (reply.isConfirmed) {


                if (rowcount > 1) {
                    var id = $(grid).jqxGrid('getrowid', rowindex);
                    var commit = $(grid).jqxGrid('deleterow', id);
                    rowcount = rowcount - 1;
                }
                else {
                    var id = $(grid).jqxGrid('getrowid', rowindex);
                    var commit = $(grid).jqxGrid('deleterow', id);
                    addrow(grid);
                }
                rowcount = $(grid).jqxGrid('getdatainformation').rowscount;
                var value = $(grid).jqxGrid('getcellvalue', rowcount - 1, cloumnname);
                if (NullToString($(grid).jqxGrid('getcellvalue', rowcount - 1, cloumnname)) != "") {
                    addrow(grid);
                    setTimeout(function () {
                        $(grid).jqxGrid('selectcell', rowcount, cloumnname);
                        $(grid).jqxGrid('focus');
                    }, 50);

                }
                else {
                    setTimeout(function () {
                        $(grid).jqxGrid('selectcell', rowcount - 1, cloumnname);
                        $(grid).jqxGrid('focus');
                    }, 50);

                }
            }
        });

    }
    else {
        if (rowcount > 1) {
            var id = $(grid).jqxGrid('getrowid', rowindex);
            var commit = $(grid).jqxGrid('deleterow', id);
            rowcount = rowcount - 1;
        }
        else {
            var id = $(grid).jqxGrid('getrowid', rowindex);
            var commit = $(grid).jqxGrid('deleterow', id);
            addrow(grid);
        }
        rowcount = $(grid).jqxGrid('getdatainformation').rowscount;
        var value = $(grid).jqxGrid('getcellvalue', rowcount - 1, cloumnname);
        if (NullToString($(grid).jqxGrid('getcellvalue', rowcount - 1, cloumnname)) != "") {
            addrow(grid);

            setTimeout(function () {
                $(grid).jqxGrid('selectcell', rowcount, cloumnname);
                $(grid).jqxGrid('focus');
            }, 50);
        }
        else {
            setTimeout(function () {
                $(grid).jqxGrid('selectcell', rowcount - 1, cloumnname);
                $(grid).jqxGrid('focus');
            }, 50);

        }
    }
}
function parseDate(str) {
    var mdy = str.split('/');
    return new Date(mdy[2], mdy[0] - 1, mdy[1]);
}
function findindex(array, value) {
    for (var i = 0; i < array.length; i++) {
        if (array[i] == value) {
            return i;
        }
    }
    return null;
}

function findcolumnindex(array, value, columnname) {
    for (var i = 0; i < array.length; i++) {
        var temp = array[i][columnname];
        if (temp == value) {
            return i;
        }
    }
    return null;
}
function VisibleColumn(filename, gridcolumns) {
    var MComid = localStorage.getItem("MComid");
    totalwidthgrid = 0;
    var getData = [];
    $.ajax({
        async: false,
        url: "/Content/Appdata/Visible/" + MComid + "/" + filename + ".json?v = " + new Date(),
        dataType: 'json',
        contentType: "application/json; charset=utf-8",
        success: function (data) {

            if (data != null) {
                if (data.length != 0) {
                    getData = data;
                    //for (var i = 0; i < data.length; i++) {
                    //    gridItemmaster.jqxGrid('showcolumn', data[i].column);
                    //}
                }
            }

        },
        error: function (error, e1) {

        },
    });
    for (var i = 0; i < getData.length; i++) {
        var column = getData[i].column;
        var Visible = getData[i].Visible;
        getData[i].Comid = MComid;
        if (Visible == false) {
            Visible = true;
        }
        else {
            Visible = false;
        }
        var Width = getData[i].Width;
        var index = findcolumnindex(gridcolumns, column, "datafield")// gridcolumns.indexOf(column);
        if (index != null) {
            try {
                var hiddenvalue = gridcolumns[index].hidden;
                if (hiddenvalue != null) {
                    gridcolumns[index].hidden = Visible;
                }
                if (Visible == false) {
                    totalwidthgrid = totalwidthgrid + Width;
                }
                gridcolumns[index].width = Width;

            }
            catch (err) {

            }
        }
    }
}
function newguid() { // Public Domain/MIT
    var d = new Date().getTime();//Timestamp
    var d2 = (performance && performance.now && (performance.now() * 1000)) || 0;//Time in microseconds since page-load or 0 if unsupported
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
        var r = Math.random() * 16;//random number between 0 and 16
        if (d > 0) {//Use timestamp until depleted
            r = (d + r) % 16 | 0;
            d = Math.floor(d / 16);
        } else {//Use microseconds since page-load if supported
            r = (d2 + r) % 16 | 0;
            d2 = Math.floor(d2 / 16);
        }
        return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16);
    });
}
function MRPWindow(window, grid, datalist) {
    MultiMRP(grid, datalist);
    var $this = $(this);
    var width = $this.width();
    var height = $this.height();
    let centerX = (width - 450) / 2;
    let centerY = (height - 450) / 2;

    // var offset = gridcashier.offset();
    $(window).jqxWindow({
        position: { x: centerX, y: centerY },
        showCollapseButton: false, maxHeight: 400, maxWidth: 700, minHeight: 200, minWidth: 200, height: 300, width: 525, isModal: true, keyboardCloseKey: 0, resizable: false,
        initContent: function () {

        }
    });
    $(window).jqxWindow('Open');
    setTimeout(function () {
        $(grid).jqxGrid('selectcell', 0, 'MRP');
        $(grid).jqxGrid('focus');
    }, 500);
}
function AutoScroll(grid, rowidnew) {
    var Rowcount = $(grid).jqxGrid('getdatainformation').rowscount;
    var top = (Rowcount * 25);
    // setTimeout(function () { $(grid).jqxGrid('refresh'); }, 10);
    setTimeout(function () { $(grid).jqxGrid('scrolloffset', top, 0); }, 10);



}
function MsgBoxViewPrintMail(msg) {
    var defer = $.Deferred();
    $('<div>' + msg + '</div>').dialog({
        autoOpen: true,
        resizable: false,
        height: 'auto',
        width: 500,
        modal: true,
        close: function () {
            $(this).dialog('destroy');
        },
        title: MsgTitle,
        buttons: {
            "Print": function () {
                defer.resolve("Print");
                $(this).dialog("close");
            },
            "View": function () {
                defer.resolve("View");
                $(this).dialog("close");
            },
            "Mail": function () {
                defer.resolve("Mail");
                $(this).dialog("close");
            },
            "Cancel": function () {
                defer.resolve("Cancel");
                $(this).dialog("close");
            }
        }
    });
    return defer.promise(); //important to return the defer promise
}
function MsgBoxViewPrint(msg) {
    var defer = $.Deferred();
    $('<div>' + msg + '</div>').dialog({
        autoOpen: true,
        resizable: false,
        height: 'auto',
        width: 500,
        modal: true,
        close: function () {
            $(this).dialog('destroy');
        },
        title: MsgTitle,
        buttons: {
            "Print": function () {
                defer.resolve("Print");
                $(this).dialog("close");
            },
            "View": function () {
                defer.resolve("View");
                $(this).dialog("close");
            },
            "Cancel": function () {
                defer.resolve("Cancel");
                $(this).dialog("close");
            }
        }
    });
    return defer.promise(); //important to return the defer promise
}
function AutoScrollNew(grid, rowidnew) {
    var Rowcount = $(grid).jqxGrid('getdatainformation').rowscount;
    var top = (Rowcount * 25);
    setTimeout(function () { $(grid).jqxGrid('refresh'); }, 100);
    // setTimeout(function () { $(grid).jqxGrid('refresh'); }, 10);
    setTimeout(function () { $(grid).jqxGrid('scrolloffset', top, 0); }, 100);
    setTimeout(function () { $(grid).jqxGrid('refresh'); }, 100);



}
function AutoScrollPurchase(grid, rowidnew, grdHeight) {
    var Rowcount = $(grid).jqxGrid('getdatainformation').rowscount;
    var reminder = grdHeight % 25;
    reminder = Rowcount - reminder;
    if (reminder > 0) {
        var top = (reminder * 75);


        setTimeout(function () { $(grid).jqxGrid('refresh'); }, 50);
        setTimeout(function () { $(grid).jqxGrid('scrolloffset', top, 0); }, 10);
    }



}
$("#txtemail").bind('keydown', function (event) {
    var key = event.charCode ? event.charCode : event.keyCode ? event.keyCode : 0;
    if (key == '13') {
        if ($("#txtemail").val() != "") {
            $("#txtpassword").jqxInput('focus');


        }
        else {
            alert("Select Vaild Emaild !!!.");

        }
    }
});
function Loginsuccess() {
    if ($("#txtpassword").val() != "") {
        var Cid = 0;
        var password = $("#txtpassword").val();
        var Emaild = $("#txtemail").val();
        loginStatus = 0;

        $.ajax({
            url: "/Login/LoginSuccess",
            type: "POST",
            dataType: "json",
            contentType: "application/json; charset=utf-8",
            data: '{"Userid":"' + Emaild + '","Pwd":"' + password + '","olduserid":"' + 0 + '","Loginonly":' + 0 + '}',
            success: function (data) {

                if (data.ok) {
                    loginStatus = 1;
                    var Count = ValNum(localStorage.getItem("LoginCount")) + 1;
                    localStorage.setItem("LoginCount", Count);
                    const date = new Date();
                    localStorage.setItem("LoginTime", date);
                    $("#userlogin").jqxWindow('Close');
                }
                else {
                    MsgBox(data.message);

                }
            },
            error: function (error) {

                MsgBox('Technical Fault Contact Software Vendor  !!!.');
            }

        });

    }
    else {
        alert("Select Vaild Password !!!.");

    }
}
$("#txtpassword").bind('keydown', function (event) {
    var key = event.charCode ? event.charCode : event.keyCode ? event.keyCode : 0;
    if (key == '13') {
        Loginsuccess();
    }
});

$(document).on('click', "#btnlogin", function () {
    Loginsuccess();
});
var loginStatus = 0;
$('#userlogin').on('close', function (event) {
    if (loginStatus == 0) {

        var str = 'Close the Page ?'
        MsgBoxYesNo(str).then(function (reply) {
            if (reply.isConfirmed) {

                MsgBox("Login Status Empty.Page Access Permission Denied !!!.");
                setTimeout(function () {
                    window.location.href = "/Home";
                }, 250);
            }
        });

    }
});

function loginwindow() {

    var flag = 1;
    if (ValNum(localStorage.getItem("LoginCount")) < 2) {

    }
    else {

        var ctime = localStorage.getItem("LoginTime");
        var Time1 = new Date(ctime);
        Time1 = new Date(Time1.getFullYear(), Time1.getMonth(), Time1.getDate(), Time1.getHours(), Time1.getMinutes() + 10)
        var nowDate = new Date();
        var LastTenMin = new Date(nowDate.getFullYear(), nowDate.getMonth(), nowDate.getDate(), nowDate.getHours(), nowDate.getMinutes());
        if (Time1 < LastTenMin) {
            localStorage.setItem("LoginCount", 0);
        }
        else {
            flag = 0;
            MsgBox("More than 2 times Login.Please Wait 10Mins !!!.");
        }
    }
    if (flag == 1) {
        alert("Already Login Another User Please Login Here !!!");
        $("#txtpassword").jqxPasswordInput({ height: 18, width: '98%' });
        $("#txtemail").jqxInput({ height: 18, width: '98%' });
        $("#txtemail").jqxInput({ placeHolder: "Enter Email" });
        $("#txtpassword").jqxInput({ placeHolder: "Enter Password" });
        $("#btnlogin").jqxButton({ width: 100, height: 40, value: "Login", textPosition: "center" });
        var $this = $(this);

        var width = $this.width();
        var height = $this.height();
        let centerX = (width - 390) / 2;
        let centerY = (height - 110) / 2;
        // $("#cashierlogin").jqxWindow({ resizable: false });

        $("#userlogin").jqxWindow({
            position: { x: centerX, y: centerY },
            showCollapseButton: false, maxHeight: 700, maxWidth: 1000, minHeight: 50, minWidth: 200, height: 135, width: 390, resizable: false, isModal: true, keyboardCloseKey: 0,
            initContent: function () {

            }
        });
        $("#userlogin").jqxWindow('Open');

        setTimeout(function () {
            $("#txtemail").jqxInput('focus');
        }, 500);
    }


}

function AutoScrollKeydown(grid, rowindex) {
    var top = ((rowindex - 1) * 25);
    var position = $(grid).jqxGrid('scrollposition');
    var left = position.left;
    setTimeout(function () { $(grid).jqxGrid('scrolloffset', top, left); }, 5);



}
function MultiMRP(grid, datalist) {

    var source =
    {
        localdata: datalist,
        datatype: "local",
        datafields:
            [
                { name: 'ProductCode', type: 'string' },
                { name: 'ProductName', type: 'string' },
                { name: 'MRP', type: 'number' },
                { name: 'Stock', type: 'number' },
                { name: 'Id', type: 'number' }

            ],
        addrow: function (rowid, rowdata, position, commit) {
            commit(true);
            AutoScroll(grid, rowid);
        },
        deleterow: function (rowid, commit) {
            commit(true);
            AutoScroll(grid, rowid);
        },
        updaterow: function (rowid, newdata, commit) {
            newdata.EditMode = 1;
            commit(true);
        }
    };

    var dataAdapter = new $.jqx.dataAdapter(source);
    $(grid).jqxGrid(
        {
            width: 512,
            height: 255,
            rowsheight: 25,
            columnsheight: 25,
            // pageable: true,
            //   sortable: true,
            scrollmode: 'deferred',
            editable: false,
            theme: 'classic',
            showaggregates: true,
            editmode: 'programmatic',
            keyboardnavigation: true,
            selectionmode: 'singlecell',

            //  pagesizeoptions: ['50', '100', '500', '1000'],
            // pagesize: 50,
            source: dataAdapter,

            columns: [
                { text: 'Description', datafield: 'ProductName', width: 311 },
                { text: 'MRP', datafield: 'MRP', width: 100, cellsalign: 'right', cellsformat: 'd2' },
                { text: 'Stock', datafield: 'Stock', width: 100, cellsalign: 'right', cellsformat: 'd2' },
                { text: 'ProductCode', datafield: 'ProductCode', width: 100, hidden: true },
                { text: 'Id', datafield: 'Id', width: 90, hidden: true }
            ]
        });
    $(grid).jqxGrid("render");
    var localizationobj = {};
    localizationobj.thousandsseparator = "";
    $(grid).jqxGrid('localizestrings', localizationobj);
    $(grid).jqxGrid('selectcell', 0, 'MRP');
    $(grid).jqxGrid('focus');
}

function ExpWindow(window, grid, code) {
    ExpStock(grid, code);
    if (ExpCount != 0) {
        var $this = $(this);

        var width = $this.width();
        var height = $this.height();
        let centerX = (width - 295) / 2;
        let centerY = (height - 330) / 2;

        // var offset = gridcashier.offset();
        $(window).jqxWindow({
            position: { x: centerX, y: centerY },
            showCollapseButton: false, maxHeight: 400, maxWidth: 700, minHeight: 200, minWidth: 200, height: 330, width: 295, isModal: true, keyboardCloseKey: 0, resizable: false,
            initContent: function () {

            }
        });
        $(window).jqxWindow('Open');
        setTimeout(function () {
            $(grid).jqxGrid('selectcell', 0, 'Stock');
            $(grid).jqxGrid('focus');
        }, 600);
    }
}
var ExpCount = 0;
function ExpStock(grid, code) {
    var Comid = localStorage.getItem("Comid");
    var getdata = {};
    $.ajax({
        async: false,
        url: "/ItemMaster/SelectExpStock",
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: '{"Id":' + code + ',"Comid":' + Comid + '}',
        success: function (data) {
            getdata = data.data;

        },
        error: function (xhr, err) {
            var responseTitle = $(xhr.responseText).filter('title').get(0);
            MsgBox($(responseTitle).text() + "\n" + formatErrorMessage(xhr, err));
        }


    });
    ExpCount = getdata.length;
    getdata.forEach((obj, index) => {
        //  obj = $.extend(obj, { [grdMRP]: parseFloat(obj[grdMRP]).toFixed(2) });

        if (obj.UOMDecimal == 2) {
            obj = $.extend(obj, { Stock: parseFloat(obj.Stock).toFixed(2) });
        } else if (obj.UOMDecimal == 3) {
            obj = $.extend(obj, { Stock: parseFloat(obj.Stock).toFixed(3) });
        }
        else {
            obj = $.extend(obj, { Stock: parseFloat(obj.Stock).toFixed(0) });
        }

    });
    var source =
    {
        localdata: getdata,
        datatype: "local",
        datafields:
            [
                { name: 'Expdate', type: 'date' },
                { name: 'MFdate', type: 'date' },
                { name: 'Stock', type: 'string' },
                { name: 'Id', type: 'int' }

            ],
        addrow: function (rowid, rowdata, position, commit) {
            commit(true);
            AutoScroll(grid, rowid);
        },
        deleterow: function (rowid, commit) {
            commit(true);
            AutoScroll(grid, rowid);
        },
        updaterow: function (rowid, newdata, commit) {
            commit(true);
        }
    };

    var dataAdapter = new $.jqx.dataAdapter(source);
    $(grid).jqxGrid(
        {
            width: 280,
            height: 280,
            rowsheight: 25,
            columnsheight: 25,
            // pageable: true,
            //   sortable: true,
            scrollmode: 'deferred',
            editable: false,
            theme: 'classic',
            showaggregates: true,
            editmode: 'programmatic',
            keyboardnavigation: true,
            selectionmode: 'singlecell',

            //  pagesizeoptions: ['50', '100', '500', '1000'],
            // pagesize: 50,
            source: dataAdapter,

            columns: [
                { text: 'Expdate', datafield: 'Expdate', width: 100, culture: 'as-IN', formatString: 'dd/MM/yyyy', cellsformat: 'dd/MM/yyyy' },
                { text: 'MFdate', datafield: 'MFdate', width: 100, culture: 'as-IN', formatString: 'dd/MM/yyyy', cellsformat: 'dd/MM/yyyy' },
                { text: 'Stock', datafield: 'Stock', width: 80, cellsalign: 'right' },
                { text: 'Id', datafield: 'Id', width: 90, hidden: true }
            ]
        });
    $(grid).jqxGrid("render");
    $(grid).jqxGrid('selectcell', 0, 'Stock');
    $(grid).jqxGrid('focus');
}
var widthnewbatch = 0;
function Batchgrid(grid, datalist) {


    var MainSet = JSON.parse(localStorage.getItem("Mainsetting"));
    var BatchNoText = MainSet[0].BatchNoName;

    var source =
    {
        localdata: datalist,
        datatype: "local",
        datafields:
            [

                { name: 'ProductName', type: 'string' },
                { name: 'BatchNo', type: 'string' },
                { name: 'Stock', type: 'number' },
                { name: 'SalesRate', type: 'number' },
                { name: 'Batchid', type: 'int' },
                { name: 'MFDate', type: 'date' },
                { name: 'ExpDate', type: 'date' },
                { name: 'SizeCombo', type: 'string' },
                { name: 'BrandCombo', type: 'string' },
                { name: 'ColorCombo', type: 'string' },
                { name: 'ModelCombo', type: 'string' },
                { name: 'GengerCombo', type: 'string' },

            ],
        addrow: function (rowid, rowdata, position, commit) {
            commit(true);
            AutoScroll(grid, rowid);
        },
        deleterow: function (rowid, commit) {
            commit(true);
            AutoScroll(grid, rowid);
        },
        updaterow: function (rowid, newdata, commit) {
            commit(true);
        }
    };

    var dataAdapter = new $.jqx.dataAdapter(source);

    var gridcolumns = [
        { text: 'Description', datafield: 'ProductName', width: 200, hidden: false },
        { text: BatchNoText, datafield: 'BatchNo', width: 140, hidden: false },
        { text: 'Stock', datafield: 'Stock', width: 75, cellsalign: 'right', cellsformat: 'd0', hidden: false },
        { text: 'SaleRate', datafield: 'SalesRate', width: 75, cellsalign: 'right', cellsformat: 'd2', hidden: false },
        { text: 'Batchid', datafield: 'Batchid', width: 75, hidden: true },
        { text: 'MFDate', datafield: 'MFDate', width: 100, culture: 'as-IN', formatString: 'dd/MM/yyyy', cellsformat: 'dd/MM/yyyy', hidden: true },
        { text: 'ExpDate', datafield: 'ExpDate', width: 100, culture: 'as-IN', formatString: 'dd/MM/yyyy', cellsformat: 'dd/MM/yyyy', hidden: true },
        { text: 'Size', datafield: 'SizeCombo', width: 75, hidden: true },
        { text: 'Brand', datafield: 'BrandCombo', width: 75, hidden: true },
        { text: 'Color', datafield: 'ColorCombo', width: 75, cellsalign: 'right', cellsformat: 'd2', hidden: true },
        { text: 'Model', datafield: 'ModelCombo', width: 75, cellsalign: 'right', cellsformat: 'd2', hidden: true },
        { text: 'Genger', datafield: 'GengerCombo', width: 75, hidden: true }
    ]

    var widthnew = 515;
    var objdata = datalist.filter(obj => obj.ExpDate != null);
    if (objdata.length != 0) {
        var index = findcolumnindex(gridcolumns, "ExpDate", "datafield")
        if (index != null) {
            gridcolumns[index].hidden = false;
        }
        widthnew = widthnew + 100;
    }
    objdata = datalist.filter(obj => obj.MFDate != null);
    if (objdata.length != 0) {
        var index = findcolumnindex(gridcolumns, "MFDate", "datafield")
        if (index != null) {
            gridcolumns[index].hidden = false;
        }
        widthnew = widthnew + 100;
    }
    objdata = datalist.filter(obj => obj.BrandCombo != "");
    if (objdata.length != 0) {
        widthnew = widthnew + 75;
        var index = findcolumnindex(gridcolumns, "BrandCombo", "datafield")
        if (index != null) {
            gridcolumns[index].hidden = false;
        }
    }
    objdata = datalist.filter(obj => obj.ColorCombo != "");
    if (objdata.length != 0) {
        widthnew = widthnew + 75;
        var index = findcolumnindex(gridcolumns, "ColorCombo", "datafield")
        if (index != null) {
            gridcolumns[index].hidden = false;
        }
    }
    objdata = datalist.filter(obj => obj.ModelCombo != "");
    if (objdata.length != 0) {
        widthnew = widthnew + 75;
        var index = findcolumnindex(gridcolumns, "ModelCombo", "datafield")
        if (index != null) {
            gridcolumns[index].hidden = false;
        }
    }
    objdata = datalist.filter(obj => obj.SizeCombo != "");
    if (objdata.length != 0) {
        widthnew = widthnew + 75;
        var index = findcolumnindex(gridcolumns, "SizeCombo", "datafield")
        if (index != null) {
            gridcolumns[index].hidden = false;
        }
    }

    widthnewbatch = widthnew;
    $(grid).jqxGrid(
        {
            width: widthnew,
            height: 300,
            rowsheight: 25,
            columnsheight: 25,
            // pageable: true,
            //   sortable: true,
            scrollmode: 'deferred',
            editable: false,
            theme: 'classic',
            showaggregates: true,
            editmode: 'programmatic',
            keyboardnavigation: true,
            selectionmode: 'singlecell',

            //  pagesizeoptions: ['50', '100', '500', '1000'],
            // pagesize: 50,
            source: dataAdapter

        });
    $(grid).jqxGrid({ columns: gridcolumns });
    $(grid).jqxGrid("render");
    var localizationobj = {};

    localizationobj.thousandsseparator = "";
    $(grid).jqxGrid('localizestrings', localizationobj);

    $(grid).jqxGrid('selectcell', 0, 'BatchNo');
    $(grid).jqxGrid('focus');
}
function BatchWindow(window, grid, datalist) {
    Batchgrid(grid, datalist);


    var $this = $(this);

    var width = $this.width();
    var height = $this.height();
    let centerX = (width - widthnewbatch + 10) / 2;
    let centerY = (height - 350) / 2;

    // var offset = gridcashier.offset();
    $(window).jqxWindow({
        position: { x: centerX, y: centerY },
        showCollapseButton: false, maxHeight: 400, maxWidth: 1000, minHeight: 200, minWidth: 200, height: 350, width: widthnewbatch + 10, isModal: true, keyboardCloseKey: 0, resizable: false,
        initContent: function () {

        }
    });
    $(window).jqxWindow('Open');
    setTimeout(function () {
        $(grid).jqxGrid('selectcell', 0, 'BatchNo');
        $(grid).jqxGrid('focus');
    }, 600);
}
function BillHoldgrid(grid, datalist) {




    var source =
    {
        localdata: datalist,
        datatype: "local",
        datafields:
            [

                { name: 'HoldName', type: 'string' },
                { name: 'Id', type: 'int' },

            ],
        addrow: function (rowid, rowdata, position, commit) {
            commit(true);
            AutoScroll(grid, rowid);
        },
        deleterow: function (rowid, commit) {
            commit(true);
            AutoScroll(grid, rowid);
        },
        updaterow: function (rowid, newdata, commit) {
            commit(true);
        }
    };

    var dataAdapter = new $.jqx.dataAdapter(source);

    var gridcolumns = [
        { text: 'HoldName', datafield: 'HoldName', width: 150, hidden: false },
        { text: 'Id', datafield: 'Id', width: 100, hidden: true }

    ]

    $(grid).jqxGrid(
        {
            width: 165,
            height: 250,
            rowsheight: 25,
            columnsheight: 25,
            // pageable: true,
            //   sortable: true,
            scrollmode: 'deferred',
            editable: false,
            theme: 'classic',
            showaggregates: true,
            editmode: 'programmatic',
            keyboardnavigation: true,
            selectionmode: 'singlecell',

            //  pagesizeoptions: ['50', '100', '500', '1000'],
            // pagesize: 50,
            source: dataAdapter

        });
    $(grid).jqxGrid({ columns: gridcolumns });
    $(grid).jqxGrid("render");
    var localizationobj = {};

    localizationobj.thousandsseparator = "";
    $(grid).jqxGrid('localizestrings', localizationobj);

    $(grid).jqxGrid('selectcell', 0, 'HoldName');
    $(grid).jqxGrid('focus');
}
function BillHoldWindow(window, grid, datalist) {
    BillHoldgrid(grid, datalist);
    var $this = $(this);

    var width = $this.width();
    var height = $this.height();
    let centerX = (width - 180) / 2;
    let centerY = (height - 300) / 2;

    // var offset = gridcashier.offset();
    $(window).jqxWindow({
        position: { x: centerX, y: centerY },
        showCollapseButton: false, maxHeight: 400, maxWidth: 700, minHeight: 100, minWidth: 100, height: 300, width: 180, isModal: true, keyboardCloseKey: 0, resizable: false,
        initContent: function () {

        }
    });
    $(window).jqxWindow('Open');
    setTimeout(function () {
        $(grid).jqxGrid('selectcell', 0, 'HoldName');
        $(grid).jqxGrid('focus');
    }, 250);
}
function ServiceCallById(url, datavalue) {
    if (datavalue != "") {
        var objlist = [];
        $.ajax({
            async: false,
            url: url,
            type: "POST",
            dataType: "json",
            contentType: "application/json; charset=utf-8",
            // data: '{"Id":' + value + '}',
            data: datavalue,
            success: function (data) {
                if (data.ok == true) {
                    objlist = data.data;
                }
                else {
                    MsgBox(data.messge);
                }

            },
            complete: function () {


            },
            error: function (xhr, err) {
                var responseTitle = $(xhr.responseText).filter('title').get(0);
                MsgBox($(responseTitle).text() + "\n" + formatErrorMessage(xhr, err));
            }
        });
        return objlist;
    }
    else {
        var objlist = [];
        $.ajax({
            async: false,
            url: url,
            type: "POST",
            dataType: "json",
            contentType: "application/json; charset=utf-8",
            // data: '{"Id":' + value + '}',
            data: JSON.stringify(objlist),
            success: function (data) {
                objlist = data;
            },
            complete: function () {
                $('#jqxLoader').jqxLoader('close');

            },
            error: function (xhr, err) {
                var responseTitle = $(xhr.responseText).filter('title').get(0);
                MsgBox($(responseTitle).text() + "\n" + formatErrorMessage(xhr, err));
            }
        });
        return objlist;
    }
}
function ZeroPad(num, places) {
    var zero = places - num.toString().length + 1;
    return Array(+(zero > 0 && zero)).join("0") + num;
}
var UnitFocus = 0;
function UnitMasterList(grid, Id, show) {
    var getdata = {};
    var objlist = {};
    UnitFocus = 0;
    var master = 1;
    if (show == true) {
        master = 0;
    }
    $.ajax({
        url: "/ItemMaster/SelectUnitMaster",
        type: "POST",
        dataType: "json",
        contentType: "application/json; charset=utf-8",
        data: '{"Id":' + Id + ',"Comid":' + Comid + ',"master":' + master + '}',
        success: function (data) {
            getdata = data.data;

            if (getdata.length != 0) {  //Add decimal places
                getdata.forEach((obj, index) => {
                    obj = $.extend(obj, { ["SaleRate"]: parseFloat(obj["SaleRate"]).toFixed(2) });
                })

                for (var i = 0; i < getdata.length; i++) {

                    if (getdata[i]["Default1"] == "1") {
                        UnitFocus = i;
                    }
                }
            }

            var source =
            {
                localdata: getdata,
                datatype: "local",
                datafields:
                    [
                        { name: 'UOMNAME', type: 'string' },
                        { name: 'Nos', type: 'string' },
                        { name: 'SaleRate', type: 'string' },
                        { name: 'Default1', type: 'number' },
                        { name: 'UOMId', type: 'number' },
                        { name: 'decimalvalue', type: 'number' },
                        { name: 'Id', type: 'number' }

                    ],
                addrow: function (rowid, rowdata, position, commit) {
                    commit(true);
                    // AutoScroll(grid, rowid);
                },
                deleterow: function (rowid, commit) {
                    commit(true);
                    // AutoScroll(grid, rowid);
                },
                updaterow: function (rowid, newdata, commit) {
                    newdata.EditMode = 1;
                    commit(true);
                }
            };

            var dataAdapter = new $.jqx.dataAdapter(source);
            $(grid).jqxGrid(
                {
                    width: 450,
                    height: 300,

                    // pageable: true,
                    //   sortable: true,
                    rowsheight: 25,
                    columnsheight: 25,
                    scrollmode: 'deferred',
                    editable: false,
                    theme: 'classic',
                    showaggregates: true,
                    editmode: 'programmatic',
                    keyboardnavigation: true,
                    selectionmode: 'singlecell',

                    //  pagesizeoptions: ['50', '100', '500', '1000'],
                    // pagesize: 50,
                    source: dataAdapter,

                    columns: [
                        { text: 'UOM', datafield: 'UOMNAME', width: 150 },
                        { text: 'Nos', datafield: 'Nos', width: 75 },
                        { text: 'SaleRate', datafield: 'SaleRate', width: 100 },
                        { text: 'Default', datafield: 'Default1', width: 75, hidden: show },
                        { text: 'UOMId', datafield: 'UOMId', width: 90, hidden: true },
                        { text: 'decimalvalue', datafield: 'decimalvalue', width: 90, hidden: true },
                        { text: 'Id', datafield: 'Id', width: 90, hidden: true }
                    ]
                });
            $(grid).jqxGrid("render");


        },
        error: function (xhr, err) {
            var responseTitle = $(xhr.responseText).filter('title').get(0);
            MsgBox($(responseTitle).text() + "\n" + formatErrorMessage(xhr, err));
        }
    });


}



function GirdNextCell(grid, rowindex, columnindex, cloumnname, widthcolumns, rowcount) {
    var tempgridcolumns = GirdColumns(grid);
    columnindex = tempgridcolumns.indexOf(columnindex);
    if (columnindex == tempgridcolumns.length - 1) {
        if (rowindex == rowcount - 1) {
            if ($(grid).jqxGrid('getcellvalue', rowindex, cloumnname) != "") {
                addrow(grid);

            }
            else {
                return;
            }
        }

        $(grid).jqxGrid('selectcell', rowindex + 1, cloumnname);
        $(grid).jqxGrid('focus');
        return;
    }
    else {
        var c1 = columnindex + 1;
        for (var i = c1; i <= tempgridcolumns.length; i++) {
            var temp = tempgridcolumns[c1];
            var flag = false;
            if (temp != null) {
                if (temp.endsWith("combo") == true) {
                    c1 = c1 + 1;
                    flag = true;
                }
            }
            if (flag == false) {
                if (tempgridcolumns.length == c1) {
                    if (rowcount - 1 == rowindex) {
                        if ($(grid).jqxGrid('getcellvalue', rowindex, cloumnname) != "") {
                            addrow(grid);
                        }
                        else {
                            return;
                        }
                    }
                    $(grid).jqxGrid('selectcell', rowindex + 1, cloumnname);
                    $(grid).jqxGrid('focus');
                    return;
                }
                else if ($(grid).jqxGrid('iscolumnvisible', temp) == true) {
                    AutoScrollH(grid, widthcolumns, temp);
                    $(grid).jqxGrid('selectcell', rowindex, temp);
                    $(grid).jqxGrid('focus');
                    return;
                }
                else {
                    c1 = c1 + 1;
                }
            }

        }
    }
}
function sidemenustop() {


    $('body').addClass('mini-sidebar');
    $(this).removeClass('active');
    $('.subdrop + ul');
    localStorage.removeItem('screenModeNightTokenState', 'night');
    setTimeout(function () {
        $("body").addClass("mini-sidebar");
        $(".header-left").removeClass("active");
    }, 100);





}
function formatErrorMessage(jqXHR, exception) {

    if (jqXHR.status === 0) {
        return ('Not connected.\nPlease verify your network connection.');
    } else if (jqXHR.status == 404) {
        return ('The requested page not found. [404]');
    } else if (jqXHR.status == 500) {
        return ('Internal Server Error [500].');
    } else if (exception === 'parsererror') {
        return ('Requested JSON parse failed.');
    } else if (exception === 'timeout') {
        return ('Time out error.');
    } else if (exception === 'abort') {
        return ('Ajax request aborted.');
    } else {
        return ('Uncaught Error.\n' + jqXHR.responseText);
    }
}

function ProductWindowP(window, grid, gridmain, X, Y, ismodel) {
    var $this = $(this);
    var offset = $(gridmain).offset();
    var Tamil = localStorage.getItem("Tamil");
    var width = 725;
    if (Tamil == "true") {
        width = 725 + 250;

    }
    // var offset = gridcashier.offset();
    $(window).jqxWindow({
        position: { x: offset.left + X, y: offset.top + Y },
        showCollapseButton: false, maxHeight: 1200, maxWidth: 1200, minHeight: 300, minWidth: 300, height: 425, width: width, keyboardCloseKey: 0, isModal: ismodel, resizable: false,
        initContent: function () {
            if (ismodel == true) {
                $('#input').jqxInput('focus');
            }
        }
    });
    $(window).on('close', function (event) {
        //  $(gridmain).jqxGrid('focus');
    });
    $(window).jqxWindow('Open');
    $("#input").jqxInput({ placeHolder: "Search ProductName", width: 440, height: 30, minLength: 1 });
    if (ismodel == true) {
        setTimeout(function () {

            $('#input').jqxInput('focus');
        }, 100);
    }
}
function ProductWindowR(window, grid, gridmain, X, Y, ismodel) {
    var $this = $(this);
    var offset = $(gridmain).offset();

    // var offset = gridcashier.offset();
    $(window).jqxWindow({
        position: { x: offset.left + X, y: offset.top + Y },
        showCollapseButton: false, maxHeight: 1200, maxWidth: 1200, minHeight: 300, minWidth: 300, height: 425, width: 725, keyboardCloseKey: 0, isModal: ismodel, resizable: false,
        initContent: function () {
            if (ismodel == true) {
                $('#input').jqxInput('focus');
            }
        }
    });
    $(window).on('close', function (event) {
        //  $(gridmain).jqxGrid('focus');
    });
    $(window).jqxWindow('Open');
    $("#input").jqxInput({ placeHolder: "Search ProductName", width: 440, height: 30, minLength: 1 });
    if (ismodel == true) {
        setTimeout(function () {

            $('#input').jqxInput('focus');
        }, 100);
    }
}

function arraygroupsum(arraylist, groupcolumn, sumcolumn) {
    var result = [];
    arraylist.reduce(function (res, value) {
        if (!res[value[groupcolumn]]) {
            res[value[groupcolumn]] = { [groupcolumn]: value[groupcolumn], [sumcolumn]: 0 };
            result.push(res[value[groupcolumn]])
        }
        res[value[groupcolumn]][sumcolumn] += ValNum(value[sumcolumn]);
        return res;
    }, {});
    return result;
}

function arraygroupsumNew(arraylist, groupcolumn, sumcolumn, sumcolumn1, sumcolumn2) {
    var result = [];
    arraylist.reduce(function (res, value) {
        if (!res[value[groupcolumn]]) {
            res[value[groupcolumn]] = { [groupcolumn]: value[groupcolumn], [sumcolumn]: 0, [sumcolumn1]: 0, [sumcolumn2]: 0 };
            result.push(res[value[groupcolumn]])
        }
        res[value[groupcolumn]][sumcolumn] += value[sumcolumn];
        res[value[groupcolumn]][sumcolumn1] += value[sumcolumn1];
        res[value[groupcolumn]][sumcolumn2] += value[sumcolumn2];
        return res;
    }, {});
    for (var i = 0; i < result.length; i++) {
        result[i][sumcolumn] = (ValNum(result[i][sumcolumn1]) + ValNum(result[i][sumcolumn2]))
    }
    return result;
}
function GridKeyPressValidation(grid, event, length, EntryType, scaleLength, Negativevalue) {
    var cell = $(grid).jqxGrid('getselectedcell');
    var rowindex = cell.rowindex;
    var columnname = cell.datafield;
    var value = $(grid).jqxGrid('getcelltext', rowindex, columnname);
    try {
        $(grid).jqxGrid('setcellvalue', rowindex, "EditMode", "1");
    }
    catch (err) {

    }
    if (GridEnterMode) {
        $(grid).jqxGrid('setcellvalue', rowindex, columnname, "");
        value = $(grid).jqxGrid('getcelltext', rowindex, columnname);
        GridEnterMode = false;
    }
    if (NullToString(value) == "-.") {
        $(grid).jqxGrid('setcellvalue', rowindex, columnname, "-0.");
        value = $(grid).jqxGrid('getcelltext', rowindex, columnname);
    }
    if (value == null) {
        value = "";
    }
    value = value.toString();
    var e = event.charCode ? event.charCode : event.keyCode ? event.keyCode : 0;
    if (e == 0) {
        if (NullToString(value).length >= 1) {
            value = value.substring(0, value.length - 1)
            $(grid).jqxGrid('setcellvalue', rowindex, columnname, value);
        }
        return;
    }
    if (EntryType == "int") {
        if (Keypress09(event.key)) {
            if (NullToString(value).length < length) {
                if (ValNum(value) == 0) {
                    $(grid).jqxGrid('setcellvalue', rowindex, columnname, event.key);
                }
                else {
                    $(grid).jqxGrid('setcellvalue', rowindex, columnname, NullToString(value) + event.key);
                }
            }
        }
        return;
    }
    else if (EntryType == "intN") {
        if (Keypress09N(event.key, NullToString(value))) {
            if (NullToString(value).length < length) {

                if (NullToString(value).toString().startsWith("-")) {
                    $(grid).jqxGrid('setcellvalue', rowindex, columnname, NullToString(value) + event.key);
                }
                else {
                    if (ValNum(value) == 0) {
                        $(grid).jqxGrid('setcellvalue', rowindex, columnname, event.key);
                    }
                    else {
                        $(grid).jqxGrid('setcellvalue', rowindex, columnname, NullToString(value) + event.key);
                    }
                }
            }
        }
        return;
    }
    else if (EntryType == "float") {

        if (KeypressAmount(event.key, NullToString(value))) {

            var ttt = NullToString(value).length;
            if (NullToString(value).length < length) {

                if (event.key == "." && NullToString(value) == "") {
                    $(grid).jqxGrid('setcellvalue', rowindex, columnname, "0.");
                    return;
                }
                if (NullToString(value).includes(".")) {
                    if (value.split(".")[1].length < scaleLength) {
                        $(grid).jqxGrid('setcellvalue', rowindex, columnname, NullToString(value) + event.key);
                    }
                    else if (value.split(".")[1].length == scaleLength) {
                        $(grid).jqxGrid('setcellvalue', rowindex, columnname, event.key);
                    }
                }
                else {
                    if (event.key == "." && ValNum(value) == 0) {
                        $(grid).jqxGrid('setcellvalue', rowindex, columnname, "0.");
                        return;
                    }
                    else if (ValNum(value) == 0) {
                        $(grid).jqxGrid('setcellvalue', rowindex, columnname, event.key);
                    }
                    else {
                        var temp = NullToString(value) + event.key;
                        $(grid).jqxGrid('setcellvalue', rowindex, columnname, temp);
                    }
                }
            }
        }
        return;
    }
    else if (EntryType == "floatN") {

        if (KeypressAmountN(event.key, NullToString(value))) {

            if (NullToString(value).length < length) {
                if (Negativevalue == 0) {
                    if (event.key == "." && NullToString(value) == "") {
                        $(grid).jqxGrid('setcellvalue', rowindex, columnname, "0.");
                        return;
                    }
                }
                if (NullToString(value).includes(".")) {
                    if (value.split(".")[1].length < scaleLength) {
                        $(grid).jqxGrid('setcellvalue', rowindex, columnname, NullToString(value) + event.key);
                    }
                    else if (value.split(".")[1].length == scaleLength) {
                        $(grid).jqxGrid('setcellvalue', rowindex, columnname, event.key);
                    }
                }
                else {
                    if (event.key == "." && ValNum(value) == 0 && Negativevalue == 0) {
                        $(grid).jqxGrid('setcellvalue', rowindex, columnname, "0.");
                        return;
                    }
                    else if (NullToString(value).toString().startsWith("-")) {
                        $(grid).jqxGrid('setcellvalue', rowindex, columnname, NullToString(value) + event.key);
                    }
                    else if (ValNum(value) == 0) {
                        $(grid).jqxGrid('setcellvalue', rowindex, columnname, event.key);
                    }
                    else {
                        $(grid).jqxGrid('setcellvalue', rowindex, columnname, NullToString(value) + event.key);
                    }
                }
            }
        }
        return;
    }
    else if (EntryType == "string") {
        if (NullToString(value).length < length) {
            $(grid).jqxGrid('setcellvalue', rowindex, columnname, NullToString(value) + event.key.toString().toUpperCase());
        }
    }
    else if (EntryType == "strings") {
        if (NullToString(value).length < length) {
            $(grid).jqxGrid('setcellvalue', rowindex, columnname, NullToString(value) + event.key.toString().toLowerCase());
        }
    }
    else {
        if (e >= 97 && e <= 122) {
            var newKey = e - 32;
            event.keyCode = newKey;
            event.charCode = newKey;
        }
    }

}