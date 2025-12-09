using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using video_meeting_rating_tool_automation.Helpers;

namespace video_meeting_rating_tool_automation.IntegrationTests
{
    public class UserControllerTests
    {
        Settings settings;

        [OneTimeSetUp]
        public void OneTimeSetUp()
        {
            settings = new Settings();
        }

        [SetUp]
        public void Setup() { /*Do nothing*/ }

        [TearDown]
        public void TearDown() { /*Do nothing*/ }

        [OneTimeTearDown]
        public void OneTimeTearDown() { /*Do nothing*/ }

        [Test]
        public void User_Login()
        {
            Assert.Ignore();
        }

        [Test]
        public void User_GetUsers()
        {
            Assert.Ignore();
        }

        [Test]
        public void User_GetUser()
        {
            Assert.Ignore();
        }

        [Test]
        public void User_Signup()
        {
            Assert.Ignore();
        }
    }
}
