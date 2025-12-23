using System;
using System.Collections.Generic;
using System.Configuration;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using testchit.Models;

namespace testchit.Controllers
{
    public class HomeController : Controller
    {
        string conStr = ConfigurationManager
                .ConnectionStrings["CHIT"]
                .ConnectionString;
        public ActionResult Index()
        {
            return View();
        }

        public ActionResult About()
        {
            ViewBag.Message = "Your application description page.";

            return View();
        }

        public ActionResult Contact()
        {
            ViewBag.Message = "Your contact page.";

            return View();
        }
        public JsonResult SaveMember(Member member)
        {
            using (SqlConnection con = new SqlConnection(conStr))
            {
                con.Open();
                string xml =
@"<Members>
    <Member>
        <Id>0</Id>
        <Name>Ravi</Name>
        <Address>Chennai</Address>
        <MobileNo>9876543210</MobileNo>
        <GroupRefid>1</GroupRefid>
    </Member>
</Members>";

                SqlCommand cmd = new SqlCommand("SP_Member1", con);
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.Add("@details", SqlDbType.Xml).Value = xml;

                cmd.ExecuteNonQuery();
                return Json(new { testc = "" }, JsonRequestBehavior.AllowGet);
                // DB code
            }
           
        }
    }
}