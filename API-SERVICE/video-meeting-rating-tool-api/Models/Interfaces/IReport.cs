using System.ComponentModel.DataAnnotations.Schema;
using System.ComponentModel.DataAnnotations;

namespace video_meeting_rating_tool_api.Models.Interfaces
{
    public interface IReport
    {
        public int ReportId { get; set; }
        public int UserId { get; set; }
        public int PresenterScore { get; set; }
        public int ListenerScore { get; set; }
        public int MeetingCount { get; set; }
        public int QuizCount { get; set; }
        public string UUID { get; set; }
        public DateTime CreateDateTime { get; set; }
    }
}
