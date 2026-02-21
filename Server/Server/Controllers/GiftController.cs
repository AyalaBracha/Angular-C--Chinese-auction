using Microsoft.AspNetCore.Mvc;
using Server.Entities;

// For more information on enabling Web API for empty projects, visit https://go.microsoft.com/fwlink/?LinkID=397860

namespace Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class GiftController : ControllerBase
    {
     
       static int Id = 41;
        // GET: api/<GiftController>
        [HttpGet]
        public ActionResult< List<Gift>> Get()
        {
            if (DataBase.gifts!=null) 
            { 
            return Ok(DataBase.gifts);
            }
            return NotFound();
        }

        // GET api/<GiftController>/5
        [HttpGet("{id}")]
        public ActionResult< Gift> Get(int id)
        {
            Gift gift= DataBase.gifts.FirstOrDefault(gift=>gift.Id==id);
            if (gift != null)
            return Ok(gift);
            return NotFound();
        }

        // POST api/<GiftController>
        [HttpPost]
        public ActionResult<List<Gift> > Post([FromBody] Gift gift)
        {   if (gift != null) { 
            gift.Id = Id;
                Id += 1;
            DataBase.gifts.Add(gift);
                return Ok(DataBase.gifts);
            }
            return BadRequest();

        }

        // PUT api/<GiftController>/5
        [HttpPut("{id}")]
        public ActionResult<List<Gift>> Put(int id, [FromBody] Gift gift)
        {
            if (gift != null)
            {
                for (int i = 0; i <DataBase.gifts.Count; i++)
                {
                    if (DataBase.gifts[i].Id==id)
                    {
                        gift.Id = id;
                        DataBase.gifts[i] = gift;
                        return Ok(DataBase.gifts);
                    } 
                }
            }
            return BadRequest();
        }

        // DELETE api/<GiftController>/5
        [HttpDelete("{id}")]
        public ActionResult<List<Gift>> Delete(int id)
        {
            for (int i = 0; i < DataBase.giftsUsers.Count; i++)
            {
                if (DataBase.giftsUsers[i].GiftId==id)
                    return BadRequest();
            }
            if (id != null)
            {
                for (int i = 0; i < DataBase.gifts.Count; i++)
                {
                    if (DataBase.gifts[i].Id == id)
                    {
                        DataBase.gifts.Remove(DataBase.gifts[i]);
                        return Ok(DataBase.gifts);
                    }
                }
                
            }
            return BadRequest();
        }
    }

    }

