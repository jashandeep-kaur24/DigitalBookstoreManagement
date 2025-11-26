using System.ComponentModel;

namespace DigitalBookStore.Dto
{
    public class ReviewDto
    {
        public string Title { get; set; }
        public int Rating { get; set; }
        [DefaultValue(null)]
        public string? Comment { get; set; }
    }
}
