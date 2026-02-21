using Microsoft.AspNetCore.Mvc;
using Server.Entities;

// For more information on enabling Web API for empty projects, visit https://go.microsoft.com/fwlink/?LinkID=397860

namespace Server.Controllers
{
    
    [Route("api/[controller]")]
    [ApiController]
    public class UsersController : ControllerBase
    {
      
        static int id = 10;
        // GET: api/<UsersController>
        [HttpGet]
        public List<User> Get()
        {
            return DataBase.users;
        }

        //GET api/<UsersController>/5
        [HttpGet("{id}")]
        public ActionResult<User>Get(int id)
        {
            for (int i = 0; i < DataBase.users.Count; i++)
            {
               if (DataBase.users[i].Id == id)  
                    return Ok(DataBase.users[i]);
            }
            return NotFound();
        }

        // POST api/<UsersController>
        [HttpPost]
        public ActionResult<int> Post([FromBody] User newUser)
        {
            newUser.Id = id++;
          
            DataBase.users.Add(newUser);
            return Ok(newUser.Id);
        }
        [HttpPost("{email}")]
       
        //public ActionResult<User> Login(string email, [FromBody]  string password)
        //{
        //    for(int i = 0; i < DataBase.users.Count(); i++)
        //    {
        //        if (DataBase.users[i].Email == email && DataBase.users[i].Password == password)
        //            return Ok(DataBase.users[i]);
        //    }
        //    return NotFound();
        //}

        // PUT api/<UsersController>/5
        //[HttpPut("{id}")]
        //public void Put(int id, [FromBody] string value)
        //{
        //}

        // DELETE api/<UsersController>/5
        //[HttpDelete("{id}")]
        //public void Delete(int id)
        //{
        //}
        [HttpPost]
        [Route("manager")]
        public ActionResult Manager([FromBody] List<string> manager)
        {

            if (DataBase.userName == manager[0] && DataBase.password == manager[1])
                return Ok();

            return NotFound();
        }
    }
}

