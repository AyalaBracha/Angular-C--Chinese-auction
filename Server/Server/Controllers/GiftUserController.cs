using Microsoft.AspNetCore.Mvc;
using Server.Entities;


// For more information on enabling Web API for empty projects, visit https://go.microsoft.com/fwlink/?LinkID=397860

namespace Server.Controllers
{


    [Route("api/[controller]")]
    [ApiController]
    public class GiftUserController : ControllerBase
    {

        static int Id = 8;
        [HttpGet]
        [Route("pay")]
        public ActionResult<List<GiftUser>> Getuser()
        {
            return DataBase.giftsUsers;

        }
        //// GET: api/<GiftUserController>
        [HttpGet]
        public ActionResult<List<Gift>> Get()
        {
            try
            {
                for (int i = 0; i < DataBase.gifts.Count; i++)
                {
                    List<int> users = new();
                    for (int j = 0; j < DataBase.giftsUsers.Count; j++)
                    {
                        if (DataBase.giftsUsers[j].GiftId == DataBase.gifts[i].Id)
                        {
                            users.Add(DataBase.giftsUsers[j].UserId);
                        }

                    }
                    if (users.Count != 0)
                    {
                        int winUser = Lattory(users.Count);
                        for (int k = 0; k < DataBase.users.Count; k++)
                        {
                            if (DataBase.users[k].Id == users[winUser])
                            {
                                DataBase.gifts[i].Lucky = DataBase.users[k];
                            }
                        }


                    }
                    else
                    {
                        DataBase.gifts[i].Lucky=new Entities.User() {FirstName= "no participent" };

                    }
                }
                return Ok(DataBase.gifts);
            }
            catch
            {
                return BadRequest();
            }
           
        }

        // GET api/<GiftUserController>/5
        [HttpGet("{id}")]
        public ActionResult<User> Get(int id)
        {
            List<int> users = new();
            for (int i = 0; i < DataBase.giftsUsers.Count; i++)
            {
                if (DataBase.giftsUsers[i].GiftId == id)
                {
                    users.Add(DataBase.giftsUsers[i].UserId);
                }

            }
            if (users.Count != 0)
            {
                int winUser = Lattory(users.Count);
                for (int i = 0; i < DataBase.users.Count; i++)
                {
                    if (DataBase.users[i].Id == users[winUser])
                    {
                        return Ok(DataBase.users[i]);
                    }
                }


            }
           
            return NotFound();

        }
        private int Lattory(int count) {
            Random rnd = new Random();
            return rnd.Next(0, count);
        }


        // POST api/<GiftUserController>
        [HttpPost("{userId}")]
        public ActionResult Post(int userId,[FromBody] List<GiftChart> gifts)
        {
            if (gifts!=null)
            {
              for (int i = 0; i < gifts.Count; i++)
            {
                    for (int j = 0; j < gifts[i].Quentity; j++)
                    {
                        GiftUser giftUser = new() { Id = Id++, GiftId = gifts[i].Id, UserId = userId };
                        DataBase.giftsUsers.Add(giftUser);
                    }
                   
            }
                return Ok();
            }
            return BadRequest();
            
        }

       
    }
}
