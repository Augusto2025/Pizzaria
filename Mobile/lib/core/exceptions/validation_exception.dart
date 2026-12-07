import 'package:dio/dio.dart';

/// Exceção personalizada para erros de validação do backend
/// Contém erros por campo para exibição na UI
class ValidationException implements Exception {
  final String message;
  final Map<String, List<String>> fieldErrors;
  final int statusCode;

  const ValidationException({
    required this.message,
    required this.fieldErrors,
    required this.statusCode,
  });

  /// Cria a partir de um erro 400 do Dio
  /// Suporta dois formatos:
  /// 1. ASP.NET Core ProblemDetails (RFC 7807) - com campo 'errors'
  /// 2. API customizada - com campos 'success', 'errorMessage', 'user', 'token'
  factory ValidationException.fromDioError(DioException error) {
    final responseData = error.response?.data;
    if (responseData is Map<String, dynamic>) {
      final fieldErrors = <String, List<String>>{};
      String message = 'Erro de validação';

      // Formato 1: ASP.NET Core ProblemDetails (RFC 7807)
      final errors = responseData['errors'] as Map<String, dynamic>?;
      if (errors != null) {
        errors.forEach((key, value) {
          if (value is List) {
            fieldErrors[key] = value.map((e) => e.toString()).toList();
          } else if (value is String) {
            fieldErrors[key] = [value];
          }
        });
        message = responseData['title'] as String? ??
                  responseData['detail'] as String? ??
                  'Erro de validação';
      }
      // Formato 2: API customizada (success/errorMessage)
      else if (responseData['success'] == false && responseData['errorMessage'] != null) {
        message = responseData['errorMessage'] as String;

        // Mapeia mensagens conhecidas para campos específicos
        final lowerMessage = message.toLowerCase();
        if (lowerMessage.contains('email') && lowerMessage.contains('cadastrad')) {
          fieldErrors['Email'] = [message];
        } else if (lowerMessage.contains('senha') || lowerMessage.contains('password')) {
          fieldErrors['Password'] = [message];
        } else if (lowerMessage.contains('nome') || lowerMessage.contains('name')) {
          fieldErrors['Name'] = [message];
        } else if (lowerMessage.contains('telefone') || lowerMessage.contains('phone')) {
          fieldErrors['Phone'] = [message];
        } else if (lowerMessage.contains('confirmar') || lowerMessage.contains('confirm')) {
          fieldErrors['ConfirmPassword'] = [message];
        }
        // Se não conseguiu mapear, deixa fieldErrors vazio para erro genérico
      }
      // Fallback para outros formatos estruturados
      else {
        message = responseData['title'] as String? ??
                  responseData['detail'] as String? ??
                  responseData['message'] as String? ??
                  'Erro de validação';
      }

      return ValidationException(
        message: message,
        fieldErrors: fieldErrors,
        statusCode: error.response?.statusCode ?? 400,
      );
    }

    // Fallback para erros não estruturados
    return ValidationException(
      message: error.message ?? 'Erro de validação',
      fieldErrors: {},
      statusCode: error.response?.statusCode ?? 400,
    );
  }

  /// Verifica se há erro para um campo específico
  bool hasError(String field) => fieldErrors.containsKey(field);

  /// Obtém a primeira mensagem de erro para um campo
  String? getError(String field) {
    final errors = fieldErrors[field];
    return errors?.isNotEmpty == true ? errors!.first : null;
  }

  /// Obtém todas as mensagens de erro para um campo
  List<String> getErrors(String field) => fieldErrors[field] ?? [];

  @override
  String toString() => 'ValidationException(message: $message, fieldErrors: $fieldErrors, statusCode: $statusCode)';
}