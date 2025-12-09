using Microsoft.AspNetCore.Cors;
using Microsoft.AspNetCore.Mvc;
using Newtonsoft.Json;
using video_meeting_rating_tool_api.Exceptions;
using video_meeting_rating_tool_api.Helpers;
using video_meeting_rating_tool_api.Models.Dtos.UserDto;
using video_meeting_rating_tool_api.Models;
using video_meeting_rating_tool_api.Models.Interfaces;
using video_meeting_rating_tool_api.Repository;

namespace video_meeting_rating_tool_api.Controllers
{
    [ApiController]
    [EnableCors("MeetingQuest_CorsPolicy")]
    [Route("api/v1/meetingquest/[controller]")]
    public class ReportController : ControllerBase
    {
        private readonly ILogger<ReportController> _logger;
        private readonly IMeetingQuestRepository _repository;
        private readonly IConfiguration _configuration;
        private readonly IStorageService _storage;
        private AwsCloudWatchClient _cloudWatchClient;

        // using repository pattern
        public ReportController(ILogger<ReportController> logger, IMeetingQuestRepository repository, IConfiguration configuration, IStorageService storage)
        {
            _logger = logger;
            _repository = repository;
            _configuration = configuration;
            _storage = storage;
            _cloudWatchClient = new AwsCloudWatchClient(_configuration);
        }

        [HttpGet("[action]/{userId}")]
        public async Task<ActionResult<string>> GetUserReport(int userId)
        {
            try
            {
                if(userId == 0)
                {
                    return NotFound("UserId provided was not found");
                }

                // meetings hosted count

                // meetings attended count

                // quizzes taken count

                // personal quiz score

                // quiz scores of meeting attendees

                // overall sentiment analysis of meetings hosted

                // ChatGPT tips and educational feedback


                await _cloudWatchClient.PublishLogToAwsCloudWatch($"User report was successfully retrieved.");
                return Ok();
            }
            catch (UserNotFoundException ex)
            {
                _repository.LogError(ex, Enums.ErrorTypes.Warning);
                _logger.LogError(ex.Message);
                await _cloudWatchClient.PublishLogToAwsCloudWatch(ex.Message);
                return NotFound(new SafeResponse() { Message = "User not found" });
            }
            catch (Exception ex)
            {
                _repository.LogError(ex, Enums.ErrorTypes.Error);
                _logger.LogError($"Error retrieving user with ID {userId}: {ex.Message}");
                await _cloudWatchClient.PublishLogToAwsCloudWatch(ex.Message);
                return Problem("There was an error processing your request, we are looking into it. Sorry for the inconvenience.");
            }
        }
    }
}
