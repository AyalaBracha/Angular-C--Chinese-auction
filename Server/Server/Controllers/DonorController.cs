using Microsoft.AspNetCore.Mvc;
using Server.Entities;

// For more information on enabling Web API for empty projects, visit https://go.microsoft.com/fwlink/?LinkID=397860

namespace Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class DonorController : ControllerBase
    {
        
        static int Id = 11;
        // GET: api/<DonorController>
        [HttpGet]

        public ActionResult<List<Donor>> Get()
        {
            if (DataBase.donors != null)
            {
                return Ok(DataBase.donors);
            }
            return NotFound();
        }


        // GET api/<DonorController>/5
        [HttpGet("{id}")]
        public ActionResult<Donor> Get(int id)
        {
            Donor donor = DataBase.donors.FirstOrDefault(donor => donor.Id == id);
            if (donor != null)
                return Ok(donor);
            return NotFound();
        }

        // POST api/<DonorController>
        [HttpPost]
        public ActionResult<List<Donor>> Post([FromBody] Donor donor)
        {
            if (donor != null)
            {
                donor.Id = Id;
                Id += 1;
                DataBase.donors.Add(donor);
                return Ok(DataBase.donors);
            }
            return BadRequest();

        }


        // PUT api/<DonorController>/5
        [HttpPut("{id}")]
        public ActionResult<List<Donor>> Put(int id, [FromBody] Donor donor)
        {
            if (donor != null)
            {
                for (int i = 0; i < DataBase.donors.Count; i++)
                {
                    if (DataBase.donors[i].Id == id)
                    {
                        donor.Id = id;
                        DataBase.donors[i] = donor;
                        return Ok(DataBase.donors);
                    }
                }
            }
            return BadRequest();
        }

        // DELETE api/<DonorController>/5
        //[HttpDelete("{id}")]
        //    public void Delete(int id)
        //    {
        //    }
    }
}


