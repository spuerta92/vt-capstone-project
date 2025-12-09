using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using video_meeting_rating_tool_api.Models.Interfaces;

namespace video_meeting_rating_tool_api.Models
{
    [Table("Reports")]
    public class Report : IReport
    {
        [Key]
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
