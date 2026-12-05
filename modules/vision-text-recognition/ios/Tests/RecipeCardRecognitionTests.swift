import Foundation
import Testing

@testable import VisionTextRecognition

private let hellofreshPreparationCrop = URL(fileURLWithPath: #filePath).deletingLastPathComponent()
    .appendingPathComponent("../../../../tests/assets/aiguillettesTeriyaki/preparation.jpg").standardizedFileURL

private func startsWithStepNumber(_ line: String, _ number: String) -> Bool {
    guard line.hasPrefix(number) else { return false }
    guard let next = line.dropFirst(number.count).first else { return true }
    return next.isWhitespace || next.isPunctuation
}

@Suite struct RecipeCardRecognitionTests {
    @Test func readsSmallStepNumbers() async throws {
        let result = try await VisionDocumentReader.read(uri: hellofreshPreparationCrop.path)
        let texts = try lineTexts(of: result)

        #expect(texts.contains { startsWithStepNumber($0, "2") })
        #expect(texts.contains { startsWithStepNumber($0, "3") })
    }
}
