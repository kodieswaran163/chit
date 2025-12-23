using System.Web;
using System.Web.Optimization;

namespace testchit
{
    public class BundleConfig
    {
        // For more information on bundling, visit https://go.microsoft.com/fwlink/?LinkId=301862
        public static void RegisterBundles(BundleCollection bundles)
        {
            bundles.Add(new Bundle("~/bundles/js").Include(
             "~/assets/js/jquery-3.6.0.min.js",
             "~/assets/js/feather.min.js",
              "~/assets/js/jquery.slimscroll.min.js",
             "~/assets/js/bootstrap.bundle.min.js",
              "~/assets/plugins/toastr/toastr.min.js",
             "~/assets/js/bootstrap.bundle.min.js",
              "~/assets/plugins/toastr/toastr.min.js",
             "~/assets/plugins/sweetalert/sweetalert2.all.min.js",
              "~/assets/js/script.js",
             "~/Content/BootStrap_4/js/bootstrap.min.js",
             "~/Content/BootStrap_4/js/bootstrap.bundle.min.js",
             "~/jqueryui/jquery-ui.min.js"));




            bundles.Add(new Bundle("~/bundles/jqxgrid").Include(
                  "~/jqwidgets/jqxcore.js",
                  "~/jqwidgets/jqxdata.js",
                  "~/jqwidgets/jqxbuttons.js",
                  "~/jqwidgets/jqxscrollbar.js",
                  "~/jqwidgets/jqxgrid.js",
                  "~/jqwidgets/jqxgrid.aggregates.js",
                  "~/jqwidgets/jqxgrid.edit.js",
                  "~/jqwidgets/jqxgrid.filter.js",
                  "~/jqwidgets/jqxgrid.pager.js",
                  "~/jqwidgets/jqxgrid.columnsresize.js",
                  "~/jqwidgets/jqxgrid.columnsreorder.js",
                  "~/jqwidgets/jqxgrid.sort.js",
                  "~/jqwidgets/jqxpasswordinput.js",
                  "~/jqwidgets/jqxwindow.js"));


            bundles.Add(new Bundle("~/Content/css").Include(
                      "~/Content/BootStrap_4/css/bootstrap.min.css",
                       "~/assets/css/style.css",
                      "~/jqwidgets/styles/jqx.base.csss",
                      "~/jqwidgets/styles/jqx.classic.css",
                      "~/assets/plugins/toastr/toatr.css"));
        }
    }
}
