import Card from './components/Card.jsx'

const App = () => {
 const jobs = [
  {
    brandLogo: "https://media.wired.com/photos/5926ffe47034dc5f91bed4e8/3:2/w_2560%2Cc_limit/google-logo.jpg",
    company: "Google",
    posted: "5 days ago",
    post: "Senior Frontend Engineer",
    tag1: "Full-time",
    tag2: "Senior level",
    pay: "$140/hr",
    location: "Mountain View, USA"
  },
  {
    brandLogo: "https://cdn.pixabay.com/photo/2021/12/14/22/29/meta-6871457_1280.png",
    company: "Meta",
    posted: "2 weeks ago",
    post: "React Developer",
    tag1: "Full-time",
    tag2: "Mid level",
    pay: "$130/hr",
    location: "Menlo Park, USA"
  },
  {
    brandLogo: "https://1000logos.net/wp-content/uploads/2016/10/Amazon-logo-meaning.jpg",
    company: "Amazon",
    posted: "10 days ago",
    post: "UI/UX Designer",
    tag1: "Part-time",
    tag2: "Senior level",
    pay: "$120/hr",
    location: "Seattle, USA"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/3840px-Microsoft_logo.svg.png",
    company: "Microsoft",
    posted: "3 weeks ago",
    post: "Full Stack Engineer",
    tag1: "Full-time",
    tag2: "Mid level",
    pay: "$135/hr",
    location: "Redmond, USA"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQM2tL_LqE0tXh0tBYRxY0_FnYVAJXw_0ArGg3BGHAByw&s=10",
    company: "Apple",
    posted: "1 week ago",
    post: "iOS Developer",
    tag1: "Full-time",
    tag2: "Senior level",
    pay: "$150/hr",
    location: "Cupertino, USA"
  },
  {
    brandLogo: "https://platform.theverge.com/wp-content/uploads/sites/2/chorus/uploads/chorus_asset/file/15844974/netflixlogo.0.0.1466448626.png?quality=90&strip=all&crop=1.2535702951444%2C0%2C97.492859409711%2C100&w=2400",
    company: "Netflix",
    posted: "6 days ago",
    post: "Frontend Engineer",
    tag1: "Full-time",
    tag2: "Senior level",
    pay: "$145/hr",
    location: "Los Gatos, USA"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Tesla_T_symbol.svg/330px-Tesla_T_symbol.svg.png",
    company: "Tesla",
    posted: "4 weeks ago",
    post: "Software Engineer",
    tag1: "Full-time",
    tag2: "Mid level",
    pay: "$125/hr",
    location: "Austin, USA"
  },
  {
    brandLogo: "https://static.vecteezy.com/system/resources/previews/018/930/480/non_2x/linkedin-logo-linkedin-icon-transparent-free-png.png",
    company: "LinkedIn",
    posted: "8 days ago",
    post: "UI Engineer",
    tag1: "Full-time",
    tag2: "Mid level",
    pay: "$128/hr",
    location: "Sunnyvale, USA"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3r5Pp8196JW12Uxw4kiUZbcUEFFmoaJgQgNesHKkUCmbF9BlWturF2c0&s=10",
    company: "Uber",
    posted: "12 days ago",
    post: "React Native Developer",
    tag1: "Contract",
    tag2: "Senior level",
    pay: "$110/hr",
    location: "San Francisco, USA"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Spotify_logo_without_text.svg/3840px-Spotify_logo_without_text.svg.png",
    company: "Spotify",
    posted: "3 days ago",
    post: "Frontend Developer",
    tag1: "Full-time",
    tag2: "Junior level",
    pay: "$105/hr",
    location: "Stockholm, Sweden"
  }
];
  return (
   <div className='parent'>
   {jobs.map(function(elem){
    return <Card company={elem.company} post={elem.post} posted={elem.posted} pay={elem.pay} location={elem.location} tag1={elem.tag1} tag2={elem.tag2} brandLogo={elem.brandLogo} />
   })}
    </div>
  
  )
}

export default App
