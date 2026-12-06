namespace PizzariaDesktop.Api.DTOs;

using System.ComponentModel.DataAnnotations;

public class LoginRequest
{
    [Required]
    [EmailAddress]
    public string Email { get; set; } = string.Empty;

    [Required]
    [MinLength(6)]
    public string Password { get; set; } = string.Empty;
}

public class RegisterRequest
{
    [Required]
    [MinLength(2)]
    public string Name { get; set; } = string.Empty;

    [Required]
    [EmailAddress]
    public string Email { get; set; } = string.Empty;

    [Required]
    [Phone]
    public string Phone { get; set; } = string.Empty;

    [Required]
    [MinLength(6)]
    public string Password { get; set; } = string.Empty;

    [Required]
    [Compare("Password", ErrorMessage = "As senhas não conferem")]
    public string ConfirmPassword { get; set; } = string.Empty;
}

public record AuthResponse(
    bool Success,
    string? ErrorMessage,
    UserDto? User,
    string? Token
);

public record UserDto(
    string Id,
    string Name,
    string Email,
    string Phone,
    DateTime CreatedAt,
    List<AddressDto>? Addresses = null
);

public record AddressDto(
    string Id,
    string Label,
    string Street,
    string Number,
    string Complement,
    string Neighborhood,
    string City,
    string State,
    string ZipCode,
    double Latitude,
    double Longitude,
    bool IsDefault
);