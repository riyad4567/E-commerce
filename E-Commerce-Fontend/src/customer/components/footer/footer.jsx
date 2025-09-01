import { Grid, Typography, Button, Link } from "@mui/material";

function Footer() {
  return (
    <div>
      <Grid
        container
        sx={{
          bgcolor: "black",
          color: "white",
          py: 5,
          px: 3,
          justifyContent: "space-around",
        }}
        className="bg-black text-white text-center mt-10"
        spacing={3}
      >
        <Grid item xs={12} sm={6} md={3} sx={{ textAlign: "center" }}>
          <Typography variant="h6" sx={{ mb: 2 }}>
            Company
          </Typography>
          <Grid container direction="column" alignItems="center">
            {["About", "Blog", "Press", "Jobs", "Partners"].map((item) => (
              <Button key={item} variant="text" color="inherit" sx={{ mb: 1 }}>
                {item}
              </Button>
            ))}
          </Grid>
        </Grid>

        <Grid item xs={12} sm={6} md={3} sx={{ textAlign: "center" }}>
          <Typography variant="h6" sx={{ mb: 2 }}>
            Solutions
          </Typography>
          <Grid container direction="column" alignItems="center">
            {["Marketing", "Analytics", "Commerce", "Insights", "Supports"].map(
              (item) => (
                <Button
                  key={item}
                  variant="text"
                  color="inherit"
                  sx={{ mb: 1 }}
                >
                  {item}
                </Button>
              )
            )}
          </Grid>
        </Grid>

        <Grid item xs={12} sm={6} md={3} sx={{ textAlign: "center" }}>
          <Typography variant="h6" sx={{ mb: 2 }}>
            Legal
          </Typography>
          <Grid container direction="column" alignItems="center">
            {["Claim", "Privacy", "Terms"].map((item) => (
              <Button key={item} variant="text" color="inherit" sx={{ mb: 1 }}>
                {item}
              </Button>
            ))}
          </Grid>
        </Grid>
      </Grid>
      
      <Grid container sx={{ bgcolor: "black", color: "white", py: 3, textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center" }}>
        <Typography variant="body2" component="p">
          &copy; 2025 My Company. All rights reserved.
        </Typography>
        <Typography variant="body2" component="p">
          Made with love by Me.
        </Typography>
        <Typography variant="body2" component="p">
          Icons made by
          <Link href="https://www.freepik.com" color="inherit" underline="always"> Freepik </Link>
          from
          <Link href="https://www.flaticon.com/" color="inherit" underline="always"> www.flaticon.com</Link>
        </Typography>
      </Grid>
    </div>
  );
}

export default Footer;
