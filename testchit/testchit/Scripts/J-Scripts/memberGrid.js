$(document).ready(function () {
    var grdId = "Id";
    var grdName = "Name";
    var grdMobileNo = "MobileNo";
    var grdAddress = "Address";
    var grdMember = $("#memberGrid");
    Widthdatacolumns = [];
    var source = {
        datatype: "json",
        datafields: [
            { name: grdId, type: 'int' },
            { name: grdName, type: 'string' },
            { name: grdMobileNo, type: 'string' },
            { name: grdAddress, type: 'string' }
        ],
        localdata: [
            { Id: 1, Name: "Ravi", MobileNo: "9876543210", Address: "Chennai" },
            { Id: 2, Name: "Kumar", MobileNo: "9123456780", Address: "Madurai" },
            { Id: 3, Name: "Suresh", MobileNo: "9988776655", Address: "Coimbatore" }
        ]
    };
    $(document).on('keydown', function (e)
    {
        var flag = 1;
        //F1
        if (e.keyCode === 112) {

            e.preventDefault();
            if (methods.gridemptycheck() == false)
                return;
            var griddata = grdMember.jqxGrid('getrows');
            if (flag == 0) {
                methods.Addrowfunc();
            }

            if (flag == 0)
                return;

            if (CheckDuplicate(grdMember, grdName, "Name") == false)
                return;
            if (!Request_Flag.Is_Request_Running()) {

                Request_Flag.Start_Request();
                var str = 'Do you Want to Save the Category Details?'
                MsgBoxYesNo(str).then(function (reply) {
                    if (reply.isConfirmed) {
                        $('#jqxLoader').jqxLoader('open');

                        $.ajax({
                            url: "/Home/SaveMember",
                            type: "POST",
                            dataType: "json",
                            contentType: "application/json; charset=utf-8",
                            data: JSON.stringify(getdata),
                            success: function (data) {
                                if (data.ok) {
                                    $('#jqxLoader').jqxLoader('close');
                                    NotificationSuccess(data.message);
                                    methods.loadCounter();
                                
                                }
                                else {
                                    MsgBox(data.message);
                                }

                            },
                            complete: function () {
                                $('#jqxLoader').jqxLoader('close');
                                Request_Flag.End_Request();
                            },
                            error: function (xhr, err) {
                                var responseTitle = $(xhr.responseText).filter('title').get(0);
                                MsgBox($(responseTitle).text() + "\n" + formatErrorMessage(xhr, err));

                            }
                        });
                    }

                    else {
                        methods.Addrowfunc();
                        Request_Flag.End_Request();
                    }
                });
            }
        }
    });
    var dataAdapter = new $.jqx.dataAdapter(source);
    grdColumns = [
        { text: 'Id', datafield: grdId, width: 80,hidden:true },
        { text: 'Member Name', datafield: grdName, width: 200 },
        { text: 'Mobile', datafield: grdMobileNo, width: 150 },
        { text: 'Address', datafield: grdAddress }
    ]
    grdMember.jqxGrid({
        width: '100%',
        height: 300,
        source: dataAdapter,
        columnsresize: true,
        pageable: true,
        sortable: true,
        filterable: true,
        keyboardnavigation: true,
        selectionmode: 'singlecell',
        columns: grdColumns
    });
    grdMember.bind('keydown', function (event) {
        var key = event.charCode ? event.charCode : event.keyCode ? event.keyCode : 0;
        if (key == '8') {
            grdMember.trigger('keypress');
        }
        if (key == '13')
        {
            var cell = grdMember.jqxGrid('getselectedcell');
            var gridcount = grdMember.jqxGrid('getrows');
            var rowcount = gridcount.length;
            var rowindex = cell.rowindex;
            var columnname = cell.datafield;
            var columnindex = grdMember.jqxGrid('getcolumnindex', cell.datafield);

            var editable = grdMember.jqxGrid('endcelledit', rowindex, cell.datafield, false);
            var value = grdMember.jqxGrid('getcellvalue', rowindex, cell.datafield);
            if (columnname == grdName) {
                if (value == null || value == "") {
                    MsgBox("Enter  Name!!!.");

                    return;
                }
                if (CheckDuplicate(grdMember, grdName, "Name") == true) {
                    GirdNextCell(grdMember, rowindex, columnname, grdName, Widthdatacolumns, rowcount);
                }
            }
            else if (columnname == grdMobileNo)
            {
                grdMember.jqxGrid('setcellvalue', rowindex, columnname, grdMember.jqxGrid('getcellvalue', rowindex, columnname));
                GirdNextCell(grdMember, rowindex, columnname, grdName, Widthdatacolumns, rowcount);
            }
            else if(columnname == grdAddress) {

                grdMember.jqxGrid('setcellvalue', rowindex, columnname, grdMember.jqxGrid('getcellvalue', rowindex, columnname));
                GirdNextCell(grdMember, rowindex, columnname, grdName, Widthdatacolumns, rowcount);

            }

            else {
                GirdNextCell(grdMember, rowindex, columnname, grdName, Widthdatacolumns, rowcount);
}




        }

        else if (key === 46) {
            var cell = grdMember.jqxGrid('getselectedcell');
            var gridcount = grdMember.jqxGrid('getrows');
            var rowcount = gridcount.length;
            var rowindex = cell.rowindex;
            var columnname = cell.datafield;
            var columnindex = grdMember.jqxGrid('getcolumnindex', cell.datafield);
            var value = grdMember.jqxGrid('getcellvalue', rowindex, grdId);
            if (value != 0 && value != null) {
                if (pagedelete == 1) {
                    var str = "Wish to Delete the Record " + grdMember.jqxGrid('getcellvalue', rowindex, grdName) + "?";
                    MsgBoxYesNo(str).then(function (reply) {
                        if (reply.isConfirmed) {
                            $('#jqxLoader').jqxLoader('open');
                            $.ajax({
                                url: "/Category/DeleteCategory",
                                type: "POST",
                                dataType: "json",
                                contentType: "application/json; charset=utf-8",
                                headers: { 'IdComList': IdComList },
                                data: '{"Id":' + value + ',"Comid":' + Comid + ',"MirrorTable":' + MirrorTable + '}',
                                success: function (data) {
                                    if (data.ok) {

                                        NotificationSuccess(data.message);
                                        DeleteRow(gridCategory, rowindex, columnindex, grdId, rowcount, 0);
                                        setTimeout(function () {
                                            var rowscount = gridCategory.jqxGrid('getdatainformation').rowscount;
                                            grdMember.jqxGrid('selectcell', rowscount - 1, grdName);
                                            grdMember.jqxGrid('focus');
                                        }, 50);
                                    }
                                    else {

                                        MsgBox(data.message);
                                    }

                                },
                                complete: function () {
                                    $('#jqxLoader').jqxLoader('close');

                                },
                                error: function (xhr, err) {
                                    var responseTitle = $(xhr.responseText).filter('title').get(0);
                                    MsgBox($(responseTitle).text() + "\n" + formatErrorMessage(xhr, err));
                                }
                            });


                        }
                    });
                }
                else {
                    MsgBox("Page Delete Permission Denied !!!.");
                    return;
                }
            }
            else {

                DeleteRow(grdMember, rowindex, columnindex, grdCategoryName, rowcount, 1);
                var rowscount = grdMember.jqxGrid('getdatainformation').rowscount;
                grdMember.jqxGrid('selectcell', rowscount - 1, grdCategoryName);
                grdMember.jqxGrid('focus');
            }
        }

    });
    grdMember.bind('keypress', function (event) {
        var e = event.charCode ? event.charCode : event.keyCode ? event.keyCode : 0;
        if (e == '13') {
            return;
        }
        var cell = grdMember.jqxGrid('getselectedcell');
        var rowindex = cell.rowindex;
        var columnname = cell.datafield;
        if (columnname == grdName) {
            GridKeyPressValidation(grdMember, event, 100, "string", 2);
        }
        else if (columnname == grdMobileNo) {
            GridKeyPressValidation(grdMember, event, 100, "string", 2);
        }
        else if (columnname == grdAddress) {
            GridKeyPressValidation(grdMember, event, 100, "string", 2);
        }
    });
    methods = (function () {
        return {
            init: function () {

                methods.loadCounter();
            },
            Addrowfunc: function () {
                addrow(gridCategory);
                var rowscount = gridCategory.jqxGrid('getdatainformation').rowscount;
                gridCategory.jqxGrid('selectcell', rowscount - 1, grdCategoryName);
                gridCategory.jqxGrid('focus');
            },

            //Grid Empty Check
            gridemptycheck: function () {
                var griddata = grdMember.jqxGrid('getrows');
                var rowcount = griddata.length;
                if (grdMember.jqxGrid('getcellvalue', rowcount - 1, grdName) == "" || grdMember.jqxGrid('getcellvalue', rowcount - 1, grdName) == null) {
                    if (rowcount > 1) {
                        var id = grdMember.jqxGrid('getrowid', rowcount - 1);
                        grdMember.jqxGrid('deleterow', id);
                    }
                }
                griddata = grdMember.jqxGrid('getrows');
                rowcount = griddata.length;
                for (var i = 0; i <= griddata.length - 1; i++) {
                    if (griddata[i].EditMode == 1) {

                        if (griddata[i].DepartmentName == "" || griddata[i].Name == null) {
                            MsgBox("Enter All DepartmentName  in the Grid !!!.");
                            grdMember.jqxGrid('selectcell', i, grdName);
                            grdMember.jqxGrid('focus');
                            return false;
                        }

                    }
                }
                return true;
            },
            loadCounter: function () {
                $('#jqxLoader').jqxLoader('open');
                var objcounter = {};
                $.ajax({
                    url: "/Category/SelectCategory",
                    type: "POST",
                    dataType: "json",
                    contentType: "application/json; charset=utf-8",
                    data: '{"Comid":' + Comid + '}',
                    success: function (data) {
                        if (data.ok == true) {
                            var objlist = data.data;
                            if (objlist.length != 0) {  //Add decimal places
                                objlist.forEach((obj, index) => {
                                    obj = $.extend(obj, { [grdGST]: parseFloat(obj[grdGST]).toFixed(2) });

                                })
                            }
                        }
                        else {
                            MsgBox(data.message);
                            return;
                        }


                        var source =
                        {
                            localdata: objlist,
                            datatype: "local",
                            datafields:
                                [
                                    { text: grdId, datafield: grdId, width: 80, hidden: true },
                                    { text: grdName, datafield: grdName, width: 200 },
                                    { text: grdMobileNo, datafield: grdMobileNo, width: 150 },
                                    { text: 'Address', datafield: grdAddress }
                                ],
                            addrow: function (rowid, rowdata, position, commit) {
                                commit(true);
                                rowidnew = rowid;
                                grdMember.jqxGrid('setcellvalue', rowdata.boundindex, grdActive, true);
                                AutoScroll(grdMember, rowid);
                            },
                            deleterow: function (rowid, commit) {
                                commit(true);
                                AutoScroll(grdMember, rowid);
                            },
                            updaterow: function (rowid, newdata, commit) {
                                newdata.EditMode = 1;
                                commit(true);

                            }
                        };
                        var dataAdapter = new $.jqx.dataAdapter(source);
                        //WidthDataColumns
                        Widthdatacolumns = gridcolumns.filter(obj => obj.pinned == false);
                        Widthdatacolumns = Widthdatacolumns.filter(obj => obj.hidden == false);
                        grdMember.jqxGrid(
                            {
                                width: '100%',
                                height: gridHeight,
                                editable: true,
                                theme: 'classic',
                                showaggregates: true,
                                editmode: 'programmatic',
                                keyboardnavigation: true,
                                selectionmode: 'singlecell',
                                enablekeyboarddelete: false,
                                rowsheight: 25,
                                columnsheight: 25,
                                source: dataAdapter,
                                columnsresize: true,
                                columns: [
                                    {
                                        text: 'S.No', sortable: false, filterable: false, editable: false,
                                        groupable: false, draggable: false, resizable: false,
                                        datafield: '', columntype: 'number', width: 50,
                                        cellsrenderer: function (row, column, value) {
                                            return "<div style='margin:4px;'>" + (value + 1) + "</div>";
                                        }
                                    }
                                ]
                            });

                        grdMember.jqxGrid("render");
                        grdMember.jqxGrid({ columns: gridcolumns });
                        addrow(grdMember);
                        var rowscount = grdMember.jqxGrid('getdatainformation').rowscount;
                        grdMember.jqxGrid('selectcell', rowscount - 1, grdName);
                        grdMember.jqxGrid('focus');


                      

                    },
                    complete: function () {
                        $('#jqxLoader').jqxLoader('close');

                    },
                    error: function (xhr, err) {
                        var responseTitle = $(xhr.responseText).filter('title').get(0);
                        MsgBox($(responseTitle).text() + "\n" + formatErrorMessage(xhr, err));
                    }

                });
            },
        }
        });
});
