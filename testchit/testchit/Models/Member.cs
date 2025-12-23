using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace testchit.Models
{
    public class Member
    {
        public int id { get; set; }
        public String Name { get; set; }
        public String Address { get; set; }
        public String MobileNo { get; set; }
        public int GroupRefid { get; set; }
    }
}