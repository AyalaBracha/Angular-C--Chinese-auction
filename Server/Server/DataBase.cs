using Server.Entities;

namespace Server
{
   static public class DataBase
    {
      static  public List<Gift> gifts { get; set; }
        static public List<Donor> donors { get; set; }
        static public List<User> users { get; set; }
        static public List<GiftUser> giftsUsers { get; set; }
        static public string password { get; set; }
        static public string userName { get; set; }
        static DataBase()
        {
            password = "214935017";
            userName = "ayala";
           
          giftsUsers = new() {
    new(){Id=1,GiftId=1,UserId=1},
    new(){Id=2,GiftId=1,UserId=9},
    new(){Id=3,GiftId=7,UserId=3},
     new(){Id=4,GiftId=1,UserId=8},
    new(){Id=5,GiftId=1,UserId=7},
    new(){Id=6,GiftId=1,UserId=2},
     new(){Id=7,GiftId=1,UserId=4},
    //new(){Id=8,GiftId=1,UserId=5},
    //new(){Id=9,GiftId=1,UserId=6},
    // new(){Id=10,GiftId=1,UserId=7},
    //new(){Id=11,GiftId=1,UserId=8},
    //new(){Id=12,GiftId=7,UserId=3},
    // new(){Id=13,GiftId=1,UserId=8},
    //new(){Id=14,GiftId=1,UserId=7},
    //new(){Id=15,GiftId=8,UserId=3},
    // new(){Id=16,GiftId=1,UserId=1},
    //new(){Id=17,GiftId=1,UserId=1},
    //new(){Id=18,GiftId=1,UserId=3},
    };
            users = new()
        {
            new(){Id = 1,FirstName="aaa",LastName="aaaaa",Address="aaaa",Phone="fsatys"},
             new(){Id = 2,FirstName="bbb",LastName="bbbb",Address="bbbbb",Phone="1234"},
              new(){Id = 3,FirstName="cccc",LastName="cccc",Address="ccccc",Phone="45678"},
              new(){Id = 4,FirstName="ddd",LastName="aaaaa",Address="aaaa",Phone="2222"},
             new(){Id = 5,FirstName="eee",LastName="bbbb",Address="bbbbb",Phone="111"},
              new(){Id = 6,FirstName="www",LastName="cccc",Address="ccccc",Phone="444"},
              new(){Id = 7,FirstName="qqq",LastName="aaaaa",Address="aaaa",Phone="7777"},
             new(){Id = 8,FirstName="rrr",LastName="bbbb",Address="bbbbb",Phone="9999"},
              new(){Id = 9,FirstName="ttt",LastName="cccc",Address="ccccc",Phone="6666"}

        };
        donors = new()
        {
            new(){Id=1,FirstName="aaa",LastName="aaa",Adress="aaa",TZ="0558"},
           new(){Id=2,FirstName="bbb",LastName="wert",Adress="aabffba",TZ="9872"},
           new(){Id=3,FirstName="wert",LastName="sdfgh",Adress="affaa",TZ="74158"},
           new(){Id=4,FirstName="zxcv",LastName="wer",Adress="aafffa",TZ="8754258"},
           new(){Id=5,FirstName="asdfgbn",LastName="dfgh",Adress="attaa",TZ="7425"},
           new(){Id=6,FirstName="eee",LastName="aaa",Adress="aaa",TZ="0558"},
           new(){Id=7,FirstName="www",LastName="wert",Adress="aabffba",TZ="9872"},
           new(){Id=8,FirstName="ccc",LastName="sdfgh",Adress="affaa",TZ="74158"},
           new(){Id=9,FirstName="ghjtuyu",LastName="wer",Adress="aafffa",TZ="8754258"},
           new(){Id=10,FirstName="ertyujhgfvbn",LastName="dfgh",Adress="attaa",TZ="7425"},
        };
            gifts = new()
        {
            new(){Id=1,Name="ערכת משחקים",Donor="eee",Price=10,Image="1.jpg",Lucky=null},
            new(){Id=2,Name="טיסה לארופה",Donor="aaa",Price=10.5,Image="2.jpg",Lucky=null},
            new(){Id=3,Name="מכונת קפה",Donor="aaa",Price=100,Image="3.jpg",Lucky=null},
            new(){Id=4,Name="ערכת נגינה",Donor="aaa",Price=107,Image="4.jpg",Lucky=null},
            new(){Id=5,Name="הפתעה",Donor="aaa",Price=10.5,Image="5.jpg",Lucky=null},
            new(){Id=6,Name="מערכת ישיבה",Donor="aaa",Price=10,Image="6.jpg",Lucky=null},
            new(){Id=7,Name="חדר שינה",Donor="aaa",Price=10.5,Image="7.jpg",Lucky=null},
            new(){Id=8,Name="מטבח מלא",Donor="aaa",Price=100,Image="8.jpg",Lucky=null},
            new(){Id=9,Name="ספות",Donor="aaa",Price=107,Image="9.jpg",Lucky=null},
            new(){Id=10,Name="שולחן וכיסאות",Donor="aaa",Price=10.5,Image="10.jpg",Lucky=null},
            new(){Id=11,Name="ויטרינה ",Donor="eee",Price=10,Image="11.jpg",Lucky=null},
            new(){Id=12,Name=" אמבטיה",Donor="aaa",Price=10.5,Image="12.jpg",Lucky=null},
            new(){Id=13,Name=" ערכה לגינה",Donor="aaa",Price=100,Image="17.jpg",Lucky=null},
            new(){Id=14,Name=" 5000$ באיקאה",Donor="aaa",Price=107,Image="18.jpg",Lucky=null},
            new(){Id=15,Name="כורסא",Donor="aaa",Price=10.5,Image="19.jpg",Lucky=null},
            new(){Id=16,Name=" ערכה למחשב",Donor="aaa",Price=10,Image="20.jpg",Lucky=null},
            new(){Id=17,Name="מחשב נייד",Donor="aaa",Price=10.5,Image="21.jpg",Lucky=null},
            new(){Id=18,Name=" רחפן",Donor="aaa",Price=100,Image="22.jpg",Lucky=null},
            new(){Id=19,Name="מצלמה",Donor="aaa",Price=107,Image="23.jpg",Lucky=null},
            new(){Id=20,Name=" שולחן שבת",Donor="aaa",Price=10.5,Image="24.jpg",Lucky=null},
            new(){Id=21,Name=" חופש באטליה",Donor="eee",Price=10,Image="25.jpg",Lucky=null},
            new(){Id=22,Name=" ערכה למטבח",Donor="aaa",Price=10.5,Image="26.jpg",Lucky=null},
            new(){Id=23,Name="  בשמחונים 1000$",Donor="aaa",Price=100,Image="27.jpg",Lucky=null},
            new(){Id=24,Name="כרטיס אשראי מוטען ב10,000$",Donor="aaa",Price=107,Image="28.jpg",Lucky=null},
            new(){Id=25,Name="מוצרי חשמל",Donor="aaa",Price=10.5,Image="29.jpg",Lucky=null},
            new(){Id=26,Name="ערכת נינגה",Donor="aaa",Price=10,Image="30.jpg",Lucky=null},
            new(){Id=27,Name="מיני בר",Donor="aaa",Price=10.5,Image="31.jpg",Lucky=null},
            new(){Id=28,Name=" מקרר",Donor="aaa",Price=100,Image="32.jpg",Lucky=null},
            new(){Id=29,Name="מחשב נייד",Donor="aaa",Price=107,Image="33.jpg",Lucky=null},
            new(){Id=30,Name="יעוץ משכנתא ",Donor="aaa",Price=10.5,Image="34.jpg",Lucky=null},
            new(){Id=31,Name="חופש בגלי צאנז ",Donor="eee",Price=10,Image="35.jpg",Lucky=null},
            new(){Id=32,Name=" טיסה לאמריקה",Donor="aaa",Price=10.5,Image="36.jpg",Lucky=null},
            new(){Id=33,Name="  טיסה ללונדון",Donor="aaa",Price=100,Image="37.jpg",Lucky=null},
            new(){Id=34,Name="1000$ במאפה נאמן",Donor="aaa",Price=107,Image="38.jpg",Lucky=null},
            new(){Id=35,Name="ערכה צהובה",Donor="aaa",Price=10.5,Image="39.jpg",Lucky=null},
            new(){Id=36,Name="  טיולי טרקטרונים",Donor="aaa",Price=10,Image="40.jpg",Lucky=null},
            new(){Id=37,Name=" 10.000$ לגבר",Donor="aaa",Price=10.5,Image="41.jpg",Lucky=null},
            new(){Id=38,Name=" תלמוד בבלי",Donor="aaa",Price=100,Image="42.jpg",Lucky=null},
            new(){Id=39,Name="אוצר החכמה",Donor="aaa",Price=107,Image="43.jpg",Lucky=null},
            new(){Id=40,Name="  איפור",Donor="aaa",Price=10.5,Image="44.jpg",Lucky=null},
        };
        }
        
    }
}
